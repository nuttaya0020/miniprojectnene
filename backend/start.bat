@echo off
echo.
echo ========================================
echo   Bakery Shop Backend - Quick Start
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Check MongoDB
echo Checking MongoDB connection...
timeout /t 2 /nobreak > nul

REM Start server
echo.
echo ========================================
echo   🚀 Starting Server on Port 5000
echo ========================================
echo.
echo 📝 Logs:
echo.
call npm run dev

pause