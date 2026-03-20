@echo off
REM =============================================================================
REM SECURE OPENCLAW SETUP SCRIPT FOR WINDOWS
REM Run this to harden your OpenClaw personal assistant installation
REM =============================================================================

echo.
echo ===========================================
echo    🔒 OpenClaw Security Hardening
echo ===========================================
echo.

REM Check for admin privileges
net session >nul 2>&1
if %errorLevel% == 0 (
    echo [WARNING] Running as Administrator is not recommended for security
    echo.
    choice /C YN /M "Continue anyway"
    if errorlevel 2 exit /b 1
)

REM Create secure directories
echo [1/5] Creating secure directories...
if not exist "%USERPROFILE%\.openclaw" mkdir "%USERPROFILE%\.openclaw"
if not exist "%USERPROFILE%\.openclaw\logs" mkdir "%USERPROFILE%\.openclaw\logs"
if not exist "%USERPROFILE%\.openclaw\backups" mkdir "%USERPROFILE%\.openclaw\backups"
if not exist "%USERPROFILE%\.openclaw\secure" mkdir "%USERPROFILE%\.openclaw\secure"

REM Set permissions (requires PowerShell)
echo [2/5] Setting secure permissions...
powershell -Command "
$path = '$env:USERPROFILE\.openclaw'
$acl = Get-Acl $path
$acl.SetAccessRuleProtection($true, $false)
$rule = New-Object System.Security.AccessControl.FileSystemAccessRule(
    $env:USERNAME, 'FullControl', 'ContainerInherit,ObjectInherit', 'None', 'Allow'
)
$acl.SetAccessRule($rule)
Set-Acl $path $acl
"

REM Generate secure token
echo [3/5] Generating secure tokens...
set "GATEWAY_TOKEN="
for /f "delims=" %%a in ('powershell -Command "-join ((1..64) | ForEach-Object { Get-Random -Maximum 16 | ForEach-Object { '0123456789abcdef'[$_] } } )"') do set "GATEWAY_TOKEN=%%a"

REM Create .env file
echo [4/5] Creating secure .env file...
if not exist "%USERPROFILE%\.openclaw\.env" (
    (
        echo # OpenClaw Secure Configuration
        echo # Generated: %date% %time%
        echo.
        echo OPENCLAW_GATEWAY_TOKEN=oc_sec_%GATEWAY_TOKEN%
        echo OPENCLAW_STATE_DIR=%USERPROFILE%\.openclaw
        echo OPENCLAW_CONFIG_PATH=%USERPROFILE%\.openclaw\openclaw.json
        echo OPENCLAW_HOME=%USERPROFILE%
        echo OPENCLAW_LOAD_SHELL_ENV=1
        echo OPENCLAW_DISABLE_TELEMETRY=1
        echo OPENCLAW_LOG_LEVEL=info
    ) > "%USERPROFILE%\.openclaw\.env"
    echo [OK] Secure .env created
) else (
    echo [SKIP] .env already exists
)

REM Copy secure config
echo [5/5] Setting up secure configuration...
if exist "openclaw.secure.json" (
    copy /Y "openclaw.secure.json" "%USERPROFILE%\.openclaw\openclaw.json" >nul
    echo [OK] Secure configuration installed
)

REM Create audit log
echo. > "%USERPROFILE%\.openclaw\logs\audit.log"

echo.
echo ===========================================
echo    ✅ Security Hardening Complete!
echo ===========================================
echo.
echo NEXT STEPS:
echo -----------
echo.
echo 1. Set your AI provider API key:
echo    set ANTHROPIC_API_KEY=your-key-here
echo.
echo 2. Or add to: %USERPROFILE%\.openclaw\.env
echo.
echo 3. Start the gateway:
echo    openclaw gateway --verbose
echo.
echo 4. Test your assistant:
echo    openclaw agent --message "Hello, secure assistant!"
echo.
echo ⚠️  IMPORTANT: Keep your API keys secure!
echo    Never share your .env file.
echo.

pause
