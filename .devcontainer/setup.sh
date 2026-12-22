#!/usr/bin/env bash
set -u

echo "=== Inicializando entorno Devcontainer para HasselPunk ==="

# Verificación de conectividad a Internet (Caso de falla / borde)
echo "[1/2] Verificando conectividad a internet..."
if curl -s --connect-timeout 3 https://registry.npmjs.org > /dev/null 2>&1; then
    echo "✔ Conectividad confirmada con npm registry."
    ONLINE=true
else
    echo "⚠ ADVERTENCIA: No se detectó conexión a internet o el registry de npm no responde."
    echo "  El contenedor se iniciará en modo offline sin bloquear la inicialización."
    ONLINE=false
fi

# Verificación e instalación de dependencias si package.json existe
echo "[2/2] Verificando archivos de dependencias del proyecto..."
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

echo "=== Inicialización del Devcontainer finalizada con éxito ==="
exit 0
