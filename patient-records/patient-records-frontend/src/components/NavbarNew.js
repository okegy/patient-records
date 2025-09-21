import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>🏥 Patient Records System</h1>
      </div>
      <div className="navbar-menu">
        {user ? (
          <>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>

            {user.role === 'doctor' && (
              <>
                <Link to="/patients" className="nav-link">Patients</Link>
                <Link to="/records" className="nav-link">Records</Link>
                <Link to="/patient-history/all" className="nav-link">Patient History</Link>
              </>
            )}

            {user.role === 'patient' && (
              <>
                <Link to="/my-records" className="nav-link">My Records</Link>
                <Link to="/my-history" className="nav-link">My History</Link>
              </>
            )}

            <span className="user-info">
              Welcome, {user.role === 'doctor' ? 'Dr. ' : ''}{user.name || user.email}
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <span className="guest-text">Please login to continue</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
