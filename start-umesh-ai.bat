@echo off
setlocal enabledelayedexpansion

echo.
echo ====================================
echo   Umesh AI - Starter
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0
cd /d "%SCRIPT_DIR%"

echo Checking dependencies...
if not exist node_modules (
    echo Installing npm packages...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo.
echo Starting Umesh AI server...
echo.
timeout /t 2

REM Start the server in a new window
start cmd /k npm start

REM Wait for server to start
timeout /t 3

REM Open browser
echo Opening browser...
start http://localhost:3000

echo.
echo ====================================
echo Umesh AI is starting!
echo Browser should open automatically.
echo If not, visit: http://localhost:3000
echo ====================================
echo.
pause
