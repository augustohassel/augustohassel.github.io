@echo off
setlocal

for %%I in ("%~dp0.") do set "REPO_DIR=%%~fI"
set "SCRIPT_PATH=%REPO_DIR%\scripts\windows\Open-DevContainer.ps1"

where pwsh.exe >nul 2>&1
if errorlevel 1 (
    echo No se encontro PowerShell 7 ^(pwsh.exe^) en el PATH.
    echo Instala PowerShell 7 y vuelve a intentarlo.
    set "EXIT_CODE=1"
    goto :finish
)

if not exist "%SCRIPT_PATH%" (
    echo No se encontro el lanzador: "%SCRIPT_PATH%"
    set "EXIT_CODE=1"
    goto :finish
)

pwsh.exe -NoProfile -File "%SCRIPT_PATH%" -Project "%REPO_DIR%" -InstallExtensions -ApplyEditorSettings %*
set "EXIT_CODE=%ERRORLEVEL%"

:finish
if not "%EXIT_CODE%"=="0" (
    echo.
    echo Error al abrir el Dev Container ^(codigo %EXIT_CODE%^). Revisa los mensajes anteriores.
    set "LAUNCH_CMD=%CMDCMDLINE:"=%"
    if /i not "%LAUNCH_CMD:/c=%"=="%LAUNCH_CMD%" pause
)

endlocal & exit /b %EXIT_CODE%
