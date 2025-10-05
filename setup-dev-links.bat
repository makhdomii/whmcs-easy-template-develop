@echo off
echo Setting up development environment links...

REM Create symbolic links for CSS
if exist "dev\css\style.css" del "dev\css\style.css"
mklink "dev\css\style.css" "templates\custom-whmcs-theme\css\style.css"

REM Create symbolic links for JavaScript
if exist "dev\js\custom.js" del "dev\js\custom.js"
mklink "dev\js\custom.js" "templates\custom-whmcs-theme\js\custom.js"

REM Create symbolic links for images
if exist "dev\images" rmdir /s "dev\images"
mklink /d "dev\images" "templates\custom-whmcs-theme\images"

echo.
echo Development links created successfully!
echo Now when you edit files in templates/custom-whmcs-theme/
echo the changes will automatically appear in dev/ folder
echo.
echo Start your dev server with: cd dev && npm start
pause
