# hasselpunk.com (`augustohassel.github.io`)

Sitio web personal, portfolio profesional y blog de **Augusto Hassel** ([www.hasselpunk.com](https://www.hasselpunk.com)).

Construido con **Astro 5** (SSG), **Tailwind CSS** bajo principios de **Material Design 3** y desplegado automáticamente en **GitHub Pages**.

## Idiomas y Feeds RSS

El blog está disponible en tres idiomas con metadatos Open Graph / Twitter, JSON-LD, sitemap i18n y feeds RSS dedicados:

| Idioma | Blog | Feed RSS |
| :--- | :--- | :--- |
| Español (default) | [www.hasselpunk.com/blog/](https://www.hasselpunk.com/blog/) | [`/rss.xml`](https://www.hasselpunk.com/rss.xml) |
| English | [www.hasselpunk.com/en/blog/](https://www.hasselpunk.com/en/blog/) | [`/en/rss.xml`](https://www.hasselpunk.com/en/rss.xml) |
| Deutsch | [www.hasselpunk.com/de/blog/](https://www.hasselpunk.com/de/blog/) | [`/de/rss.xml`](https://www.hasselpunk.com/de/rss.xml) |

Otros artefactos de descubrimiento público:
- Sitemap: [`/sitemap-index.xml`](https://www.hasselpunk.com/sitemap-index.xml)
- Robots: [`/robots.txt`](https://www.hasselpunk.com/robots.txt)
- Contexto para LLMs: [`/llms.txt`](https://www.hasselpunk.com/llms.txt)

## Series y Artículos Destacados

- **Monstruito / IA aplicada**: artículos sobre construcción de agentes, delegación de pensamiento y economía de herramientas de IA (`bringing-the-little-monster-to-life`, `thinking-cannot-be-delegated`, `nobody-pays-20-dollars-for-the-ai-they-use`).
- **Parra**: retrospectiva técnica y lecciones aprendidas (`farewell-to-parra-lessons-learned`).
- **Skydive**: cambio de paradigma en paracaidismo y tecnología (`skydive-paradigm-shift`).
- **Archivo / R & Shiny**: publicaciones históricas en español sobre Shiny, Docker y Google Cloud.

## Desarrollo Local

```bash
npm install
npm run dev       # Servidor local en http://localhost:4321 (detener con Ctrl+C)
npm run build     # astro check + astro build + scripts/check-links.mjs
```

### Dev Containers con Antigravity IDE (Windows)

El proyecto incluye una receta portable en [`.devcontainer/devcontainer.json`](.devcontainer/devcontainer.json) (Node 22 Bookworm, GitHub CLI, Astro, Tailwind CSS IntelliSense y Prettier) compatible tanto con **VS Code** como con **Antigravity IDE de escritorio** sin necesidad de instalar Node ni npm en el host. Si `GITHUB_PERSONAL_ACCESS_TOKEN` está definida en el entorno de Windows (se recomienda un PAT *fine-grained* con permisos mínimos), se reenvía de forma opcional al contenedor para el MCP de GitHub (en clones limpios sin esa variable el arranque continúa normalmente; al agregarla o rotarla en Windows, recrear el contenedor con `-Rebuild`).

Los plugins globales de Antigravity se montan en el volumen nombrado `antigravity-plugins` (`/home/node/.gemini/config/plugins`) y [`.devcontainer/setup.sh`](.devcontainer/setup.sh) instala automáticamente [AgentToolkit](https://github.com/augustohassel/AgentToolkit) (`skills-personales`) la primera vez que el volumen está vacío, conservándolo entre reconstrucciones y compartiéndolo con otros repositorios que monten el mismo volumen (si falló por estar offline, ejecutar `bash .devcontainer/setup.sh` dentro del contenedor al recuperar conexión).

#### 1. Preparación única de `@devcontainers/cli` (PowerShell 7)

Desde la raíz del repositorio en PowerShell 7 (la carpeta `/local/` está excluida de Git en `.gitignore`):

```powershell
$ErrorActionPreference = 'Stop'
$dir = Join-Path $PWD 'local/devcontainers-0.92.0'
if (Test-Path $dir) { throw 'El destino ya existe.' }
New-Item -ItemType Directory -Path $dir -Force | Out-Null
$pkg = Join-Path $dir 'cli.tgz'
Invoke-WebRequest 'https://registry.npmjs.org/@devcontainers/cli/-/cli-0.92.0.tgz' -OutFile $pkg
$hash = [Convert]::ToBase64String([Security.Cryptography.SHA512]::HashData([IO.File]::ReadAllBytes($pkg)))
if ($hash -cne 'rk3jJsealrtyrS7gl3tRFamgWHY9NHGxBcrHbszrJtJuT0rpXPaM+/Ko9fc1uJAv+yhq/BODW/OZupCJd7+pCA==') { throw 'Paquete inesperado.' }
tar.exe -xf $pkg -C $dir
if ($LASTEXITCODE) { throw 'Fallo al extraer la CLI.' }
```

#### 2. Abrir el blog en Antigravity IDE

Con **Docker Desktop** activo en modo Linux y el puerto `127.0.0.1:4321` libre:

```powershell
$proyecto = $PWD.Path
$script = (Resolve-Path ./scripts/windows/Open-DevContainer.ps1).Path
& $script -Project $proyecto -InstallExtensions -ApplyEditorSettings
```

Opcionalmente, crear un acceso directo en el Escritorio (paso manual):

```powershell
$destino = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Abrir Blog.lnk'
if (Test-Path $destino) { throw 'Ya existe ese acceso directo.' }
$atajo = (New-Object -ComObject WScript.Shell).CreateShortcut($destino)
$atajo.TargetPath = Join-Path $PSHOME 'pwsh.exe'
$atajo.Arguments = "-NoProfile -File `"$script`" -Project `"$proyecto`" -InstallExtensions -ApplyEditorSettings"
$atajo.WorkingDirectory = $proyecto
$atajo.Save()
```

#### 3. Arrancar y detener el servidor dentro del contenedor

Una vez abierto Antigravity IDE conectado al contenedor (`/workspaces/augustohassel.github.io`), abrir una terminal integrada y ejecutar:

```bash
npm run dev       # Disponible en http://127.0.0.1:4321/ (/, /en/, /de/)
```

- **Cerrar el servidor**: presionar `Ctrl+C` en la terminal integrada.
- **Validar compilación**: ejecutar `npm run build` dentro del contenedor.

#### 4. Recrear o reconstruir el contenedor

Cerrar la ventana remota antes de recrear o reconstruir. En ambos casos el script pedirá escribir `REBUILD` para confirmar (cancelar conserva el contenedor intacto):

- **Con caché de Docker** (recomendado tras cambios en `.devcontainer/devcontainer.json`, como `containerEnv` o puertos):

  ```powershell
  .\scripts\windows\Open-DevContainer.ps1 -Project $PWD.Path -InstallExtensions -ApplyEditorSettings -Rebuild
  ```

- **Sin caché de Docker** (reconstrucción completa desde cero del `Dockerfile` y Features):

  ```powershell
  .\scripts\windows\Open-DevContainer.ps1 -Project $PWD.Path -InstallExtensions -ApplyEditorSettings -RebuildWithoutCache
  ```

#### 5. Navegador headless (`/browser`)

- [`.devcontainer/Dockerfile`](.devcontainer/Dockerfile) instala `google-chrome-stable` y `postStartCommand` ejecuta [`.devcontainer/start-chrome.sh`](.devcontainer/start-chrome.sh) automáticamente al iniciar el contenedor, dejando Chrome headless escuchando en `127.0.0.1:9222` con `~/.config/google-chrome/DevToolsActivePort` sincronizado.
- Verificación rápida desde el contenedor:

  ```bash
  curl -sf http://127.0.0.1:9222/json/version
  ```

  Si no responde, relanzar manualmente con `bash .devcontainer/start-chrome.sh`.

#### 6. Diagnóstico rápido

- Si el acceso directo falla y se cierra la ventana, ejecutar el comando de apertura directamente en PowerShell 7 para leer el diagnóstico y revisar **Show Antigravity Dev Containers Log**.
- Si las extensiones ya aparecen instaladas en el contenedor pero no se activan, ejecutar **Developer: Reload Window**.
- Si faltan dependencias (`node_modules`), revisar la salida de `postCreateCommand` y ejecutar `npm install` dentro del contenedor.

## Distribución Orgánica

La sindicación hacia **Dev.to** es *opt-in* por artículo (`syndicate: true` en el frontmatter de posts en inglés) y publica directamente (`published: true`) preservando `canonical_url` hacia `www.hasselpunk.com`.

- Script idempotente: `node scripts/syndicate.mjs --dry-run`
- Workflows: [`.github/workflows/syndicate.yml`](.github/workflows/syndicate.yml) y [`.github/workflows/indexnow.yml`](.github/workflows/indexnow.yml)
- Runbook completo y checklist operativo: [`docs/distribucion.md`](docs/distribucion.md)
