@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\vite.cmd call npm.cmd ci
call npm.cmd run dev -- --open
