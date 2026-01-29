@echo off
REM Gagellan Website - Setup Script for Windows
REM This script sets up the development environment

echo 🚀 Setting up Gagellan Website...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org/
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js version: %NODE_VERSION%
echo ✅ npm version: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ⚠️  Please update .env with your actual values
) else (
    echo ✅ .env file already exists
)

echo.
echo ✅ Setup complete!
echo.
echo 🎯 Next steps:
echo    1. Update .env with your configuration
echo    2. Run 'npm start' to start development server
echo    3. Open http://localhost:3000 in your browser
echo.
echo 📚 For more info, see GETTING_STARTED.md
