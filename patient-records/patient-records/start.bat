@echo off
echo Starting Patient Records System...

echo.
echo === Starting Backend ===
start cmd /k "cd /d C:\Users\DELL\Downloads\patient-records\patient-records-api && C:\Program Files\nodejs\npm.cmd run dev"

timeout /t 5 /nobreak > nul

echo.
echo === Starting Frontend ===
start cmd /k "cd /d C:\Users\DELL\Downloads\patient-records\patient-records-frontend && C:\Program Files\nodejs\npm.cmd start"

timeout /t 5 /nobreak > nul

echo.
echo === Seeding Database ===
start cmd /k "cd /d C:\Users\DELL\Downloads\patient-records\patient-records-api && C:\Program Files\nodejs\node.exe dummy_data.js"

echo.
echo === System Started! ===
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Login Credentials:
echo Doctors: emily.johnson@hospital.com / password123
echo Patients: john.doe@example.com / password123
echo.
pause
