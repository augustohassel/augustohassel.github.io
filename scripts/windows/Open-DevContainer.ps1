#requires -Version 7.0
# El modo Project usa la CLI local (@devcontainers/cli 0.92.0) con el runtime de Antigravity IDE.
[CmdletBinding(DefaultParameterSetName = 'Project')]
param(
    [Parameter(Mandatory, ParameterSetName = 'Project')][string]$Project,
    [Parameter(ParameterSetName = 'Project')][switch]$Rebuild,
    [Parameter(ParameterSetName = 'Project')][switch]$RebuildWithoutCache,
    [Parameter(ParameterSetName = 'Project')][switch]$InstallExtensions,
    [Parameter(ParameterSetName = 'Project')][switch]$ApplyEditorSettings,
    [Parameter(Mandatory, ParameterSetName = 'Existing')][ValidatePattern('^[a-f0-9]{64}$')][string]$ContainerId,
    [Parameter(Mandatory, ParameterSetName = 'Existing')][ValidatePattern('^/(?!/)[^\r\n]+$')][string]$Workspace,
    [string]$UserDataDir
)

$ErrorActionPreference = 'Stop'

function Test-LoopbackPortAvailable {
    param([Parameter(Mandatory)][int]$Port)
    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
    $listener.ExclusiveAddressUse = $true
    try {
        $listener.Start()
        return $true
    } catch [Net.Sockets.SocketException] {
        return $false
    } finally {
        $listener.Stop()
    }
}

function Get-PublishedLoopbackPorts {
    param([Parameter(Mandatory)][string]$RecipePath)
    $raw = Get-Content -LiteralPath $RecipePath -Raw
    return @(
        [regex]::Matches($raw, '(?:--publish|-p)(?:=|\s+|"\s*,\s*")(?:127\.0\.0\.1:)?(\d+):\d+') |
            ForEach-Object { [int]$_.Groups[1].Value } |
            Sort-Object -Unique
    )
}

function Invoke-DockerAllowStderr {
    param([Parameter(Mandatory)][string[]]$Arguments)
    $prevEap = $ErrorActionPreference
    $hasNativePref = Test-Path variable:PSNativeCommandUseErrorActionPreference
    $prevNativePref = if ($hasNativePref) { $PSNativeCommandUseErrorActionPreference } else { $null }
    try {
        $ErrorActionPreference = 'Continue'
        if ($hasNativePref) { $PSNativeCommandUseErrorActionPreference = $false }
        $output = & docker.exe @Arguments 2>&1
        return [pscustomobject]@{ Output = $output; ExitCode = $LASTEXITCODE }
    } finally {
        $ErrorActionPreference = $prevEap
        if ($hasNativePref) { $PSNativeCommandUseErrorActionPreference = $prevNativePref }
    }
}

if (!(Get-Command docker.exe -CommandType Application -ErrorAction SilentlyContinue)) {
    throw 'No se encontro docker.exe en el PATH. Verifica la instalacion de Docker Desktop.'
}

$ide = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity IDE\bin\antigravity-ide.cmd'
if (!(Test-Path -LiteralPath $ide -PathType Leaf)) {
    $cmd = Get-Command antigravity-ide.cmd -CommandType Application -ErrorAction SilentlyContinue
    if (!$cmd) {
        throw 'No se encontro Antigravity IDE (antigravity-ide.cmd). Verifica la instalacion de Antigravity IDE.'
    }
    $ide = $cmd.Source
}
$app = Split-Path (Split-Path $ide)

$options = @()
if ($UserDataDir) {
    if (!(Test-Path -LiteralPath $UserDataDir -PathType Container)) {
        throw "No existe el directorio indicado en -UserDataDir: $UserDataDir"
    }
    $profilePath = (Get-Item -LiteralPath $UserDataDir).FullName
    $options = @('--user-data-dir', $profilePath, '--extensions-dir', (Join-Path $profilePath 'ext'))
}

$productVersion = $null
if ($InstallExtensions -or $ApplyEditorSettings) {
    $productFile = Join-Path $app 'resources\app\product.json'
    if (!(Test-Path -LiteralPath $productFile -PathType Leaf)) {
        throw "No se encontro product.json en $productFile. Verifica la instalacion de Antigravity IDE."
    }
    $product = Get-Content -LiteralPath $productFile -Raw | ConvertFrom-Json
    if ([string]::IsNullOrWhiteSpace($product.ideVersion) -or [string]::IsNullOrWhiteSpace($product.commit)) {
        throw 'product.json no contiene ideVersion y commit validos. Esta version de Antigravity IDE puede requerir actualizar el lanzador.'
    }
    $productVersion = "$($product.ideVersion)-$($product.commit)"
    if ($productVersion -notmatch '^[A-Za-z0-9._-]+$') {
        throw "Formato inesperado de version/commit en product.json: $productVersion"
    }
}

if ($PSCmdlet.ParameterSetName -eq 'Project') {
    if (!(Test-Path -LiteralPath $Project -PathType Container)) {
        throw "No existe la carpeta del proyecto: $Project"
    }
    $folder = (Get-Item -LiteralPath $Project).FullName
    $recipe = Join-Path $folder '.devcontainer\devcontainer.json'
    if (!(Test-Path -LiteralPath $recipe -PathType Leaf)) {
        $recipe = Join-Path $folder '.devcontainer.json'
    }
    if (!(Test-Path -LiteralPath $recipe -PathType Leaf)) {
        throw 'Falta .devcontainer/devcontainer.json o .devcontainer.json en el proyecto.'
    }

    $runtime = Join-Path $app 'Antigravity IDE.exe'
    $cli = Join-Path $PSScriptRoot '..\..\local\devcontainers-0.92.0\package\devcontainer.js'
    if (!(Test-Path -LiteralPath $runtime -PathType Leaf)) {
        throw "No se encontro el runtime de Antigravity IDE en $runtime."
    }
    if (!(Test-Path -LiteralPath $cli -PathType Leaf)) {
        throw 'Falta la CLI local en local/devcontainers-0.92.0/package/devcontainer.js. Preparala siguiendo el README.'
    }

    $label = "devcontainer.local_folder=$folder"
    $ids = @(docker.exe ps -aq --no-trunc --filter "label=$label" 2>$null)
    if ($LASTEXITCODE -ne 0) {
        throw 'Docker Desktop no responde o esta detenido. Inicia Docker Desktop en modo Linux y volve a intentar.'
    }
    if ($ids.Count -gt 1) {
        throw 'Hay varios contenedores para esta carpeta. Revisa Docker Desktop antes de continuar.'
    }

    $isRunning = $false
    if ($ids.Count -eq 1) {
        $existingStatus = (docker.exe container inspect --format '{{.State.Status}}' $ids[0] 2>$null)
        if ($LASTEXITCODE -ne 0) {
            throw 'No se pudo inspeccionar el contenedor existente en Docker Desktop.'
        }
        $isRunning = ($existingStatus.Trim() -eq 'running')
    }

    if (!$isRunning) {
        foreach ($port in (Get-PublishedLoopbackPorts -RecipePath $recipe)) {
            if (!(Test-LoopbackPortAvailable -Port $port)) {
                throw "El puerto 127.0.0.1:$port ya esta ocupado por otro proceso o contenedor. Libera ese puerto y volve a intentar."
            }
        }
    }

    $up = @('up', '--workspace-folder', $folder, '--mount-workspace-git-root', 'false', '--id-label', $label)
    if ($InstallExtensions -or $ApplyEditorSettings) { $up += '--include-configuration' }
    if ($RebuildWithoutCache) {
        $up += '--build-no-cache'
    }
    if (($Rebuild -or $RebuildWithoutCache) -and $ids.Count) {
        $short = $ids[0].Substring(0, 12)
        if ((Read-Host "Se eliminara $short de $folder y sus cambios internos. Escribi REBUILD para continuar") -cne 'REBUILD') {
            throw 'Reconstruccion cancelada.'
        }
        $up += '--remove-existing-container'
    }

    # Electron es una aplicacion grafica en Windows. Esperar su salida antes de leer el JSON.
    $start = [Diagnostics.ProcessStartInfo]::new($runtime)
    $start.UseShellExecute = $false
    $start.RedirectStandardOutput = $true
    $start.StandardOutputEncoding = [Text.Encoding]::UTF8
    $start.Environment['ELECTRON_RUN_AS_NODE'] = '1'
    foreach ($arg in @($cli) + $up) { $start.ArgumentList.Add($arg) }
    $process = [Diagnostics.Process]::Start($start)
    try {
        $output = $process.StandardOutput.ReadToEnd()
        $process.WaitForExit()
        if ($process.ExitCode -ne 0) { throw 'Fallo devcontainer up. Revisa la salida anterior.' }
        $result = $output | ConvertFrom-Json
    } finally {
        $process.Dispose()
    }
    if ($result.outcome -ne 'success' -or $result.containerId -notmatch '^[a-f0-9]{64}$' -or
        $result.remoteWorkspaceFolder -notmatch '^/[^\r\n]+$') {
        throw 'Respuesta inesperada de Dev Containers.'
    }
    $ContainerId = $result.containerId
    $Workspace = $result.remoteWorkspaceFolder
}

if ($Workspace.Split('/') -contains '..' -or $Workspace.Split('/') -contains '.') {
    throw 'La carpeta remota debe ser una ruta absoluta sin segmentos relativos.'
}

$infoRaw = docker.exe container inspect $ContainerId 2>$null
if ($LASTEXITCODE -ne 0) {
    throw 'Revisa Docker Desktop y el ID del contenedor preparado.'
}
$info = ($infoRaw -join "`n") | ConvertFrom-Json
if ($info -is [array]) { $info = $info[0] }
if ($info.Id -ne $ContainerId) {
    throw 'Revisa Docker Desktop y el ID del contenedor preparado.'
}
if ($PSCmdlet.ParameterSetName -eq 'Existing' -and $Workspace -cnotin $info.Mounts.Destination) {
    throw 'La carpeta solicitada no es un montaje de este contenedor.'
}
if ($info.State.Status -in 'created', 'exited') {
    docker.exe start $ContainerId | Out-Null
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo iniciar el contenedor.' }
} elseif ($info.State.Status -ne 'running') {
    throw "Estado inesperado: $($info.State.Status)"
}

# Formato de Attach to Running Container de Antigravity IDE 2.10.0.
# Un nombre reutilizado tras un rebuild puede enfocar una ventana desconectada.
$destination = @{ containerId = $ContainerId } | ConvertTo-Json -Compress
$bytes = [Text.Encoding]::UTF8.GetBytes($destination)
$hex = [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()
$uriPath = ($Workspace.Split('/') | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/'
& $ide @options --new-window --folder-uri "vscode-remote://dev-container+$hex$uriPath"
if ($LASTEXITCODE -ne 0) { throw 'Antigravity IDE no pudo abrir el proyecto.' }

if (!$InstallExtensions -and !$ApplyEditorSettings) { return }

# La CLI ya interpreto el JSON con comentarios. No aceptar rutas, URLs ni opciones de consola.
$vscodeEntries = @($result.configuration.customizations.vscode | Where-Object { $_ })
$requested = @(
    foreach ($entry in $vscodeEntries) {
        if ($InstallExtensions -and $entry.extensions) {
            $entry.extensions | Where-Object { $_ }
        }
    }
) | Sort-Object -Unique

$settings = @{}
if ($ApplyEditorSettings) {
    # Solo preferencias de formato. No importar ajustes de seguridad, terminal ni tareas.
    foreach ($prefs in @($vscodeEntries.settings | Where-Object { $_ })) {
        $scopes = @('') + @($prefs.PSObject.Properties.Name | Where-Object { $_ -match '^\[[a-z0-9_-]+\]$' })
        foreach ($scope in $scopes) {
            $values = if ($scope) { $prefs.$scope } else { $prefs }
            if (!$values) { continue }
            $format = @{}
            if ($values.'editor.formatOnSave' -is [bool]) {
                $format['editor.formatOnSave'] = $values.'editor.formatOnSave'
            }
            $formatter = $values.'editor.defaultFormatter'
            if ($formatter -is [string] -and $formatter -match '^[a-z0-9_-]+\.[a-z0-9_-]+$') {
                $format['editor.defaultFormatter'] = $formatter
            }
            if (!$format.Count) { continue }
            if ($scope) {
                if (!$settings.ContainsKey($scope)) { $settings[$scope] = @{} }
                $target = $settings[$scope]
            } else {
                $target = $settings
            }
            foreach ($key in $format.Keys) { $target[$key] = $format[$key] }
        }
    }
}

if (!$requested.Count -and !$settings.Count) { return }
foreach ($extension in $requested) {
    if ($extension -notmatch '^[a-z0-9][a-z0-9_-]*\.[a-z0-9][a-z0-9_-]*$') {
        throw "Se requiere un ID de extension publisher.name: $extension"
    }
}

$user = $result.remoteUser
if (!$user -or $user -notmatch '^[a-z_][a-z0-9_-]*$|^\d+(:\d+)?$') {
    throw 'No se pudo determinar un usuario remoto valido.'
}
$exec = @('exec', '--user', $user, $ContainerId)

# En la primera conexion el IDE extrae su servidor de forma asincrona.
# Validar lock y ejecucion real para evitar ETXTBSY ("text file busy") en node.
$serverOut = & docker.exe @exec sh -c '
    base="$HOME/.antigravity-ide-server"
    dir="$base/bin/$1"
    lock="$base/.installation_lock"
    for i in $(seq 1 120); do
        if test -x "$dir/bin/antigravity-ide-server" && test -x "$dir/node" &&
            test -d "$dir/extensions" && test -f "$dir/product.json" &&
            ( ! test -e "$lock" || ! command -v flock >/dev/null 2>&1 || flock -s -n "$lock" true >/dev/null 2>&1 ) &&
            "$dir/bin/antigravity-ide-server" --version >/dev/null 2>&1; then
            echo "$dir"
            exit 0
        fi
        sleep 1
    done
    exit 1' sh $productVersion
$server = if ($serverOut) { (($serverOut | Select-Object -Last 1).ToString()).Trim() } else { '' }
if ($LASTEXITCODE -or !$server -or $server -notmatch '^/[^\r\n]+$' -or
    $server.Split('/') -contains '..' -or $server.Split('/') -contains '.') {
    throw 'El servidor remoto no esta listo o devolvio una ruta invalida. Revisa la conexion y volve a abrir.'
}

if ($settings.Count) {
    # Machine corresponde al usuario remoto. No modificar el repo ni el perfil de Windows.
    $payload = $settings | ConvertTo-Json -Compress
    $payload | & docker.exe exec -i --user $user $ContainerId "$server/node" -e '
        const fs = require("fs"), path = require("path");
        const dir = path.join(process.env.HOME, ".antigravity-ide-server/data/Machine");
        const file = path.join(dir, "settings.json");
        const patch = JSON.parse(fs.readFileSync(0, "utf8"));
        fs.mkdirSync(dir, { recursive: true });
        let old = {};
        if (fs.existsSync(file)) {
            try { old = JSON.parse(fs.readFileSync(file, "utf8")); }
            catch { throw Error("Cannot read existing settings.json"); }
        }
        if (!old || typeof old !== "object" || Array.isArray(old)) throw Error("Invalid settings");
        for (const key of Object.keys(patch)) {
            if (key.startsWith("[")) patch[key] = { ...old[key], ...patch[key] };
        }
        const next = { ...old, ...patch };
        if (JSON.stringify(old) !== JSON.stringify(next)) {
            const tmp = file + "." + process.pid + ".tmp";
            fs.writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n", { flag: "wx", mode: 0o600 });
            fs.renameSync(tmp, file);
        }'
    if ($LASTEXITCODE) {
        throw 'No se pudieron aplicar los ajustes remotos. Revisa Machine/settings.json (JSON estricto).'
    }
}

if (!$requested.Count) { return }
$serverCli = "$server/bin/antigravity-ide-server"
$builtins = & docker.exe @exec "$server/node" -e '
    const fs = require("fs"), base = process.argv[1];
    for (const folder of fs.readdirSync(base)) {
        const file = base + "/" + folder + "/package.json";
        if (!fs.existsSync(file)) continue;
        const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
        console.log(pkg.publisher + "." + pkg.name);
    }' "$server/extensions"
if ($LASTEXITCODE) { throw 'No se pudieron verificar las extensiones integradas.' }

function Get-RemoteExtensionIds {
    $res = Invoke-DockerAllowStderr -Arguments ($exec + @($serverCli, '--list-extensions'))
    if ($res.ExitCode -ne 0) { throw 'No se pudieron consultar las extensiones remotas.' }
    $res.Output | Where-Object { $_ -is [string] -and $_ -match '^[a-z0-9_-]+\.[a-z0-9_-]+$' }
}

$installed = @(Get-RemoteExtensionIds)
$missing = @($requested | Where-Object { $_ -notin $builtins -and $_ -notin $installed })
if (!$missing.Count) { Write-Host 'Extensiones remotas disponibles.'; return }

foreach ($extension in $missing) {
    Write-Host "Instalando en el contenedor: $extension"
    # En 2.10.0 la telemetria puede fallar despues de instalar. Verificar el inventario.
    $res = Invoke-DockerAllowStderr -Arguments ($exec + @($serverCli, '--install-extension', $extension))
    if ($res.ExitCode -ne 0 -and !($res.Output -match "reading 'fireEvent'")) {
        Write-Warning "La CLI devolvio un error para $extension. Se verificara el resultado."
    }
}

$installed = @(Get-RemoteExtensionIds)
$failed = @($missing | Where-Object { $_ -notin $installed })
if ($failed.Count) { throw "Extensiones remotas pendientes: $($failed -join ', ')" }
Write-Host 'Extensiones instaladas. Si el editor no las detecta, ejecuta Developer: Reload Window.'
