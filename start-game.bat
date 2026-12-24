@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 goto usepy
where python >nul 2>nul
if %errorlevel%==0 goto usepython
echo Python was not found.
echo Install it from https://www.python.org/downloads/ (tick "Add Python to PATH"),
echo or use VS Code + the Live Server extension (see README.md).
pause
exit /b

:usepy
start "" cmd /c "timeout /t 2 >nul & start http://localhost:8000"
echo Dino Brawl is running at http://localhost:8000  (close this window to stop it)
py -m http.server 8000
exit /b

:usepython
start "" cmd /c "timeout /t 2 >nul & start http://localhost:8000"
echo Dino Brawl is running at http://localhost:8000  (close this window to stop it)
python -m http.server 8000
exit /b
