#!/usr/bin/env bash
set -u

echo "=== Inicializando entorno Devcontainer para HasselPunk ==="

# Verificación de conectividad a Internet (Caso de falla / borde)
echo "[1/4] Verificando conectividad a internet..."
if curl -s --connect-timeout 3 https://registry.npmjs.org > /dev/null 2>&1; then
    echo "✔ Conectividad confirmada con npm registry."
    ONLINE=true
else
    echo "⚠ ADVERTENCIA: No se detectó conexión a internet o el registry de npm no responde."
    echo "  El contenedor se iniciará en modo offline sin bloquear la inicialización."
    ONLINE=false
fi

# Verificación e instalación de dependencias si package.json existe
echo "[2/4] Verificando archivos de dependencias del proyecto..."
if [ -f "package.json" ]; then
    if [ "$ONLINE" = true ]; then
        echo "Instalando dependencias con npm install..."
        npm install || {
            echo "⚠ npm install finalizó con advertencias, pero el entorno continúa activo."
        }
    else
        echo "⚠ Modo offline: Se detectó package.json pero no hay conexión; omitiendo npm install."
    fi
else
    echo "ℹ No se encontró package.json en el directorio del proyecto; omitiendo npm install."
fi

# Verificación e instalación idempotente de AgentToolkit (skills-personales) en volumen persistente
echo "[3/4] Verificando plugin AgentToolkit (skills-personales)..."
PLUGINS_DIR="${ANTIGRAVITY_PLUGINS_DIR:-$HOME/.gemini/config/plugins}"
PLUGIN_DIR="$PLUGINS_DIR/skills-personales"
TOOLKIT_ZIP_URL="${AGENT_TOOLKIT_ZIP_URL:-https://github.com/augustohassel/AgentToolkit/releases/latest/download/skills-personales.zip}"

install_agent_toolkit() {
    mkdir -p "$PLUGINS_DIR" 2>/dev/null || true
    if [ ! -w "$PLUGINS_DIR" ] && command -v sudo >/dev/null 2>&1; then
        sudo -n chown -R "$(id -u):$(id -g)" "$PLUGINS_DIR" 2>/dev/null || true
    fi

    if [ ! -w "$PLUGINS_DIR" ]; then
        echo "⚠ No hay permisos de escritura en $PLUGINS_DIR; omitiendo instalación de AgentToolkit."
        return 0
    fi

    if [ -L "$PLUGIN_DIR" ]; then
        echo "✔ Plugin skills-personales detectado como enlace simbólico en $PLUGIN_DIR (modo desarrollo); se conserva intacto."
        return 0
    fi

    if [ -f "$PLUGIN_DIR/plugin.json" ]; then
        echo "✔ Plugin skills-personales ya instalado en $PLUGIN_DIR."
        return 0
    fi

    if [ "${ONLINE:-true}" != true ]; then
        echo "⚠ Modo offline: AgentToolkit no está instalado en $PLUGIN_DIR; se omite la descarga."
        return 0
    fi

    # Subshell para aislar el lock (flock) y garantizar limpieza ante salida o señal (INT/TERM)
    (
        lock_file="$PLUGINS_DIR/.skills-personales.lock"
        if command -v flock >/dev/null 2>&1; then
            exec 9>"$lock_file"
            if ! flock -w 30 9; then
                echo "⚠ Timeout esperando bloqueo en $PLUGINS_DIR; omitiendo instalación de AgentToolkit."
                exit 0
            fi
        fi

        if [ -L "$PLUGIN_DIR" ]; then
            echo "✔ Plugin skills-personales detectado como enlace simbólico en $PLUGIN_DIR; se conserva intacto."
            exit 0
        fi

        if [ -f "$PLUGIN_DIR/plugin.json" ]; then
            echo "✔ Plugin skills-personales ya estaba disponible en $PLUGIN_DIR."
            exit 0
        fi

        stage_root="$(mktemp -d "$PLUGINS_DIR/.skills-personales.tmp.XXXXXX")" || {
            echo "⚠ No se pudo crear directorio temporal en $PLUGINS_DIR para instalar AgentToolkit."
            exit 0
        }
        trap 'rm -rf "$stage_root"' EXIT INT TERM

        zip_path="$stage_root/skills-personales.zip"
        extract_dir="$stage_root/extract"

        echo "Descargando AgentToolkit desde GitHub Releases..."
        if ! curl -fsSL --proto '=https' --tlsv1.2 --connect-timeout 5 --max-time 30 "$TOOLKIT_ZIP_URL" -o "$zip_path"; then
            echo "⚠ No se pudo descargar AgentToolkit ($TOOLKIT_ZIP_URL); el entorno continúa activo."
            exit 0
        fi

        mkdir -p "$extract_dir"
        if command -v unzip >/dev/null 2>&1; then
            if ! unzip -oq "$zip_path" -d "$extract_dir" < /dev/null; then
                echo "⚠ Error al descomprimir skills-personales.zip; el entorno continúa activo."
                exit 0
            fi
        elif command -v python3 >/dev/null 2>&1; then
            if ! python3 -m zipfile -e "$zip_path" "$extract_dir"; then
                echo "⚠ Error al descomprimir skills-personales.zip con python3; el entorno continúa activo."
                exit 0
            fi
        else
            echo "⚠ No se encontró unzip ni python3 para descomprimir AgentToolkit; el entorno continúa activo."
            exit 0
        fi

        if [ -f "$extract_dir/plugin.json" ]; then
            src_dir="$extract_dir"
        elif [ -f "$extract_dir/skills-personales/plugin.json" ]; then
            src_dir="$extract_dir/skills-personales"
        else
            echo "⚠ El paquete descargado no contiene plugin.json; se omite la instalación."
            exit 0
        fi

        if rm -rf "$PLUGIN_DIR" && mv -T "$src_dir" "$PLUGIN_DIR"; then
            echo "✔ AgentToolkit (skills-personales) instalado en $PLUGIN_DIR."
        else
            echo "⚠ Error al mover AgentToolkit hacia $PLUGIN_DIR; el entorno continúa activo."
        fi
    )

    return 0
}

install_agent_toolkit

# Configuración idempotente de git safe.directory para montajes desde Windows
echo "[4/4] Verificando configuración de git safe.directory..."
configure_git_safe_directory() {
    if ! command -v git >/dev/null 2>&1; then
        echo "⚠ git no está disponible; omitiendo configuración de safe.directory."
        return 0
    fi

    local repo_dir
    repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." 2>/dev/null && pwd -P)" || {
        echo "⚠ No se pudo resolver el directorio raíz del repositorio; omitiendo safe.directory."
        return 0
    }

    if git config --global --get-all safe.directory 2>/dev/null | sed 's:\(.\)/*$:\1:' | grep -Fxq "$repo_dir"; then
        echo "✔ Repositorio ya registrado en git safe.directory ($repo_dir)."
        return 0
    fi

    if git config --global --add safe.directory "$repo_dir" 2>/dev/null; then
        echo "✔ Repositorio registrado en git safe.directory ($repo_dir)."
    else
        echo "⚠ No se pudo escribir ~/.gitconfig para safe.directory ($repo_dir); el entorno continúa activo."
    fi

    return 0
}

configure_git_safe_directory

echo "=== Inicialización del Devcontainer finalizada con éxito ==="
exit 0
