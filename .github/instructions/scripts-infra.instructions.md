---
description: 'Directrices de desarrollo para scripts Node ESM, PowerShell, Devcontainer y GitHub Actions en HasselPunk: resiliencia, manejo de errores, secretos y simplificación.'
applyTo: 'scripts/**/*.mjs, scripts/**/*.ps1, .devcontainer/**/*, .github/workflows/**/*.yml'
---

# Directrices de desarrollo: Scripts, Devcontainer y CI/CD

Convenciones técnicas y criterios de calidad para scripts operativos (`Node.js 22 ESM`, `PowerShell 7+`, `Bash`) y pipelines de GitHub Actions.

## Arquitectura y diseño

- Mantener scripts autocontenidos, deterministas e idempotentes usando las APIs nativas del runtime (`node:fs`, `node:path`, `fetch` nativo en Node 22) sin sumar dependencias npm innecesarias.
- Todo script que interactúe con servicios externos o realice escrituras remotas (como `scripts/syndicate.mjs`) debe soportar modo `--dry-run`, filtros acotados (ej. `--slug`) e idempotencia comprobable antes de publicar o mutar estado remoto.
- En `.github/workflows/*.yml`, separar claramente validación/build de despliegue o publicación, restringiendo acciones productivas (`deploy`, inyección de `PUBLIC_GA_MEASUREMENT_ID`, `indexnow`, `syndicate`) a `master` y nunca a `pull_request`.
- Mantener portabilidad entre host Windows (`scripts/windows/Open-DevContainer.ps1`) y contenedor Linux (`.devcontainer/setup.sh`, fin de línea LF en `*.sh` según `.gitattributes`).

## Patrones esperados (Do / Don't)

- **Hacer (Do):**
  - En **scripts de validación, distribución y lanzador** (`scripts/*.mjs`, `scripts/windows/*.ps1`, workflows CI): aplicar enfoque *fail-fast* estricto propagando códigos de salida no-cero ante errores.
  - En **PowerShell**: declarar `#requires -Version 7.0`, `[CmdletBinding(...)]`, `$ErrorActionPreference = 'Stop'`, validaciones de parámetros (`[ValidatePattern]`, `Test-Path -LiteralPath`) y limpieza en bloques `finally`.
  - En **Bash de Devcontainer** (`.devcontainer/setup.sh`): entrecomillar variables (`"$var"`), usar `mktemp` + `trap` para limpieza de temporales, `flock` al mutar volúmenes compartidos y verificar existencia de binarios (`command -v`) antes de invocarlos.
  - En **GitHub Actions**: fijar `node-version: 22`, declarar `permissions` mínimos necesarios y configurar `concurrency` en jobs con efectos externos o despliegue.
- **Evitar (Don't):**
  - Ejecutar `git push`, despliegues o escrituras remotas desde scripts de validación local.
  - Escribir archivos temporales sin limpieza dentro del árbol versionado del repositorio.
  - Imprimir tokens, encabezados de autorización o respuestas crudas que puedan contener credenciales en `stdout`/`stderr` o logs de CI.
- **Comentarios:** explicar únicamente supuestos de entorno (Windows/Docker/WSL, timeouts, restricciones de APIs externas como Hashnode/Dev.to o degradación offline); evitar comentarios obvios o código comentado.

## Manejo de errores y casos borde

- **Regla dual de errores (acordada para este repositorio):**
  - **Fail-fast estricto** en `scripts/check-links.mjs`, `scripts/syndicate.mjs`, `scripts/windows/Open-DevContainer.ps1` y `.github/workflows/*.yml`: ante artefactos faltantes, respuestas HTTP inesperadas, redirects no esperados (ej. `301` de APIs externas) o parámetros inválidos, informar el error con contexto claro en `stderr` y salir con código distinto de `0` (incluso en `--dry-run` cuando hay errores de configuración o parseo).
  - **Degradación controlada no bloqueante** exclusivamente en scripts de bootstrap del Devcontainer (`.devcontainer/setup.sh`, con `set -u` sin `-e`): ante falta de conectividad, permisos de volumen o fallos de descarga externa, emitir advertencia clara y continuar sin impedir que el contenedor arranque.
- Todas las llamadas HTTP en scripts Node deben configurar timeout explícito mediante `AbortController` (ej. `15000 ms`) y liberar el temporizador en `finally`.
- Contemplar siempre rutas relativas con espacios o caracteres codificados, archivos faltantes y entornos sin red.

## Datos, consultas y librerías compartidas

- Leer secretos y parámetros sensibles exclusivamente desde variables de entorno o GitHub Secrets (`DEVTO_API_KEY`, `HASHNODE_TOKEN`, `HASHNODE_PUBLICATION_ID`) y variables públicas explícitas desde GitHub Variables (`PUBLIC_GA_MEASUREMENT_ID`).
- Aplicar redacción de secretos (`redactSecret`) sobre cualquier mensaje de error o log proveniente de APIs externas antes de imprimirlo.
- Preservar la lista de artefactos críticos validados por `scripts/check-links.mjs` (`CNAME`, `robots.txt`, `llms.txt`, `sitemap-index.xml`, `rss.xml`, `en/rss.xml`, `de/rss.xml` y `og:image`/`twitter:image` absolutos `https://`).

## Pruebas y validación

- Validación según los archivos tocados:
  - Scripts Node ESM (`scripts/*.mjs`): `node --check scripts/<archivo>.mjs`, `npm run check:links` (tras `npm run build`) y `node scripts/syndicate.mjs --dry-run` (o `--slug=<slug>`).
  - Scripts Bash (`.devcontainer/*.sh`): `bash -n .devcontainer/setup.sh` y verificación de finales de línea LF.
  - Scripts PowerShell (`scripts/windows/*.ps1`): validación sintáctica con PowerShell (`pwsh`) cuando esté disponible y prueba de flags no destructivos.
  - Lógica pura nueva con casos borde no triviales en `scripts/*.mjs`: pruebas livianas opcionales con `node --test`.

## Criterios de simplificación

- **Simplificar activamente en el `git diff`:**
  - Condicionales anidados reemplazables por *guard clauses* y funciones pequeñas con responsabilidad clara.
  - Lógica duplicada entre funciones del mismo script o entre pasos de workflows repetidos.
  - Variables, flags o ramas de compatibilidad obsoletas que ya no tengan invocadores.
- **Evitar al simplificar:**
  - Eliminar guardas de seguridad, validaciones de entrada, redacción de secretos, `trap` de limpieza, `flock`, timeouts o verificaciones de idempotencia.
  - Introducir capas de indirección o frameworks CLI externos donde basta un parser de argumentos simple y legible.
  - Cambiar `set -u` por `set -euo pipefail` en `.devcontainer/setup.sh` rompiendo su contrato de degradación offline.
