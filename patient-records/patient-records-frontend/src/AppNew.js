import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './components/Login';
import Navbar from './components/Navbar';

// Placeholder components for dashboards and lists
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import PatientHistory from './components/PatientHistoryNew';

const Patients = () => <h2>Patients List (Doctor only)</h2>;
const Records = () => <h2>Records List (Doctor only)</h2>;
const MyRecords = () => <h2>My Records (Patient only)</h2>;

const PrivateRoute = ({ children, roles }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute roles={['doctor', 'patient']}>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />}
            </PrivateRoute>
          }
        />
        <Route
          path="/patients"
          element={
            <PrivateRoute roles={['doctor']}>
              <Patients />
            </PrivateRoute>
          }
        />
        <Route
          path="/records"
          element={
            <PrivateRoute roles={['doctor']}>
              <Records />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-records"
          element={
            <PrivateRoute roles={['patient']}>
              <MyRecords />
            </PrivateRoute>
          }
        />
        <Route
          path="/patient-history/:patientId"
          element={
            <PrivateRoute roles={['doctor']}>
              <PatientHistory isDoctorView={true} />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-history"
          element={
            <PrivateRoute roles={['patient']}>
              <PatientHistory isDoctorView={false} />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default function AppWrapper() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
