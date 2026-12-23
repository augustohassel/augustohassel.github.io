#!/usr/bin/env bash
set -u

FOREGROUND=false
if [ "${1:-}" = "--foreground" ]; then
    FOREGROUND=true
fi

DEFAULT_DATA_DIR="$HOME/.config/google-chrome"
USER_DATA_DIR="${CHROME_USER_DATA_DIR:-$HOME/.config/google-chrome-cdp}"
DEBUG_PORT="${CHROME_DEBUG_PORT:-9222}"
LOG_FILE="/tmp/chrome-headless.log"

sync_devtools_active_port() {
    mkdir -p "$DEFAULT_DATA_DIR"
    if [ -s "$USER_DATA_DIR/DevToolsActivePort" ]; then
        rm -f "$DEFAULT_DATA_DIR/DevToolsActivePort"
        cp -f "$USER_DATA_DIR/DevToolsActivePort" "$DEFAULT_DATA_DIR/DevToolsActivePort"
        chmod 600 "$DEFAULT_DATA_DIR/DevToolsActivePort"
        return 0
    fi
    return 1
}

ensure_devtools_active_port() {
    local ws_path
    ws_path="$(curl -sf "http://127.0.0.1:${DEBUG_PORT}/json/version" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); if (d.webSocketDebuggerUrl) console.log(new URL(d.webSocketDebuggerUrl).pathname);" 2>/dev/null || true)"
    if [ -n "$ws_path" ]; then
        mkdir -p "$DEFAULT_DATA_DIR" "$USER_DATA_DIR"
        printf '%s\n%s\n' "$DEBUG_PORT" "$ws_path" > "$USER_DATA_DIR/DevToolsActivePort"
        rm -f "$DEFAULT_DATA_DIR/DevToolsActivePort"
        cp -f "$USER_DATA_DIR/DevToolsActivePort" "$DEFAULT_DATA_DIR/DevToolsActivePort"
        chmod 600 "$DEFAULT_DATA_DIR/DevToolsActivePort"
        return 0
    fi
    sync_devtools_active_port
}

if curl -sf "http://127.0.0.1:${DEBUG_PORT}/json/version" >/dev/null 2>&1; then
    if ensure_devtools_active_port; then
        echo "✔ Google Chrome headless ya está activo en 127.0.0.1:${DEBUG_PORT}."
        exit 0
    fi
fi

CHROME_BIN=""
if command -v google-chrome-stable >/dev/null 2>&1; then
    CHROME_BIN="$(command -v google-chrome-stable)"
elif command -v google-chrome >/dev/null 2>&1; then
    CHROME_BIN="$(command -v google-chrome)"
fi

if [ -z "$CHROME_BIN" ]; then
    echo "⚠ Google Chrome no está instalado; omitiendo inicio de Chrome headless (reconstruí el Dev Container para instalarlo)."
    exit 0
fi

mkdir -p "$DEFAULT_DATA_DIR" "$USER_DATA_DIR"

CHROME_ARGS=(
    --headless=new
    --remote-debugging-port="$DEBUG_PORT"
    --remote-debugging-address=127.0.0.1
    --user-data-dir="$USER_DATA_DIR"
    --no-first-run
    --no-default-browser-check
    --no-sandbox
    --disable-dev-shm-usage
    --disable-gpu
)

if [ "$FOREGROUND" = true ]; then
    echo "Iniciando Google Chrome headless en primer plano (127.0.0.1:${DEBUG_PORT})..."
    (
        for _ in $(seq 1 20); do
            if curl -sf "http://127.0.0.1:${DEBUG_PORT}/json/version" >/dev/null 2>&1 && ensure_devtools_active_port; then
                echo "✔ Google Chrome headless listo en 127.0.0.1:${DEBUG_PORT} (DevToolsActivePort sincronizado)."
                exit 0
            fi
            sleep 0.5
        done
        echo "⚠ No se pudo sincronizar DevToolsActivePort en 10s." >&2
    ) &
    exec "$CHROME_BIN" "${CHROME_ARGS[@]}"
fi

echo "Iniciando Google Chrome headless en 127.0.0.1:${DEBUG_PORT}..."
setsid "$CHROME_BIN" "${CHROME_ARGS[@]}" >"$LOG_FILE" 2>&1 < /dev/null &

for _ in $(seq 1 20); do
    if curl -sf "http://127.0.0.1:${DEBUG_PORT}/json/version" >/dev/null 2>&1 && ensure_devtools_active_port; then
        echo "✔ Google Chrome headless listo en 127.0.0.1:${DEBUG_PORT} (DevToolsActivePort generado)."
        exit 0
    fi
    sleep 0.5
done

echo "⚠ Chrome headless no respondió en 10s. Últimas líneas de ${LOG_FILE}:"
tail -n 20 "$LOG_FILE" 2>/dev/null || true
exit 1
