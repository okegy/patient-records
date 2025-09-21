@echo off
echo Updating Patient Records System with new features...

echo.
echo === Updating Frontend Components ===
copy "patient-records-frontend\src\components\PatientHistoryNew.js" "patient-records-frontend\src\components\PatientHistory.js" /Y
copy "patient-records-frontend\src\components\DoctorDashboardNew.js" "patient-records-frontend\src\components\DoctorDashboard.js" /Y
copy "patient-records-frontend\src\components\PatientDashboardNew.js" "patient-records-frontend\src\components\PatientDashboard.js" /Y
copy "patient-records-frontend\src\components\NavbarNew.js" "patient-records-frontend\src\components\Navbar.js" /Y
copy "patient-records-frontend\src\AppNew.js" "patient-records-frontend\src\App.js" /Y

echo.
echo === Adding Patient History CSS ===
if not exist "patient-records-frontend\src\components\PatientHistory.css" (
    copy "patient-records-frontend\src\components\PatientHistory.css" "patient-records-frontend\src\components\PatientHistory.css" /Y
)

echo.
echo === System Update Complete! ===
echo.
echo New Features Added:
echo ✅ Patient History Timeline
echo ✅ Medical Records with Details
echo ✅ Role-based History Access
echo ✅ Enhanced UI with Medical Theme
echo ✅ Doctor and Patient Separate Views
echo.
echo To use the new features:
echo 1. Start your backend: cd patient-records-api && npm run dev
echo 2. Start your frontend: cd patient-records-frontend && npm start
echo 3. Login as doctor or patient
echo 4. Navigate to "My History" (patients) or "Patient History" (doctors)
echo.
echo URLs:
echo - Frontend: http://localhost:3001
echo - Backend: http://localhost:3000
echo.
pause
