import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import Login from './components/Login';
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import PatientHistory from './components/PatientHistory';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="app">
        {user && <Navbar />}
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={user ? <Navigate to={user.role === 'doctor' ? '/doctor-dashboard' : '/patient-dashboard'} /> : <Login />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/doctor-dashboard" element={user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/login" />} />
            <Route path="/patient-dashboard" element={user?.role === 'patient' ? <PatientDashboard /> : <Navigate to="/login" />} />
            <Route path="/patient-history" element={<PatientHistory />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
