@echo off
REM Start backend and frontend on correct ports

cd /d C:\Projects\GGS\ggs-updating

echo.
echo ============================================
echo Gagellan Services Startup
echo ============================================
echo.

REM Start backend on port 5000
echo Starting Backend on port 5000...
start "Backend Server" cmd /k "node server.js"

REM Wait 3 seconds for backend to initialize
timeout /t 3 /nobreak

REM Start frontend on port 3000
echo Starting Frontend on port 3000...
start "Frontend Server" cmd /k "set PORT=3000 && npm start"

echo.
echo ============================================
echo Services Started!
echo ============================================
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ============================================
echo.
pause
