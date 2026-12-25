@echo off
title SURI 2.0
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js bulunamadi. https://nodejs.org adresinden kur. & pause & exit /b 1)
start "" http://localhost:5200
node scripts\serve.cjs
pause
