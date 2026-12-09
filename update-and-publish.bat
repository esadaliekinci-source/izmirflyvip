@echo off
cd /d "%~dp0"
echo.
echo === 1/4 Regenerating the database client ===
echo (If the dev server is running in another window, close it first with Ctrl+C.)
call npx prisma generate
if errorlevel 1 goto fail

echo.
echo === 2/4 Adding the new tables to the database ===
call npx prisma migrate deploy
if errorlevel 1 goto fail

echo.
echo === 3/4 Checking the code ===
call npx tsc --noEmit
if errorlevel 1 goto fail

echo.
echo === 4/4 Sending to GitHub (Vercel will redeploy by itself) ===
git add -A
git commit -m "accounts, reviews, prices"
git push
if errorlevel 1 goto fail

echo.
echo ALL DONE. Wait 2-3 minutes, then open your Vercel site.
pause
exit /b 0

:fail
echo.
echo SOMETHING FAILED. Copy the red text above and send it to Claude.
pause
exit /b 1
