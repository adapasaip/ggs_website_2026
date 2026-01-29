@echo off
SETLOCAL ENABLEDELAYEDEXPANSION

echo.
echo =====================================
echo    Gagellan Website - Full Stack
echo =====================================
echo.

REM Check if required environment variables are set
if "%CAREERS_PASSWORD%"=="" (
    echo [WARNING] CAREERS_PASSWORD is not set in .env
    echo Please update the .env file with your email credentials
)

if "%CONTACT_PASSWORD%"=="" (
    echo [WARNING] CONTACT_PASSWORD is not set in .env
    echo Please update the .env file with your email credentials
)

echo.
echo Starting backend server (Port 5000)...
echo.

REM Start the backend server in a new window
start "Backend Server" cmd /k "cd /d %~dp0 && node server.js"

REM Wait a moment for the server to start
timeout /t 2 /nobreak

echo.
echo Starting React frontend (Port 3000)...
echo.

REM Start the React app
call npm start

ENDLOCAL
