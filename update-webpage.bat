@echo off
cd /d "%~dp0"
echo ==============================================
echo  Rebuilding README Data & Updating GitHub Pages
echo ==============================================
echo.
powershell -ExecutionPolicy Bypass -File "scripts\build_site_data.ps1"
if errorlevel 1 (
    echo Failed to rebuild assets\readme-data.js!
    pause
    exit /b 1
)
echo.
git add index.html report.html .nojekyll assets\ scripts\build_site_data.ps1 update-webpage.bat README.md
git commit -m "Update GitHub Pages portal, README viewer, and PDF export"
echo.
echo Pushing changes to GitHub...
git push origin main
echo.
echo ==============================================
echo  Done! Your webpage will be live in 1-2 minutes:
echo  https://abhaybadiyari123.github.io/Backend-Development/
echo ==============================================
echo.
pause
