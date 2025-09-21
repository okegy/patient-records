import React from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout, isDoctor, isPatient } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Patient Records</h1>
      </div>
      <div className="navbar-menu">
        {user && (
          <>
            <span>Welcome, {user.name || user.email}</span>
            <span>({user.role})</span>
            <button onClick={() => navigate('/dashboard')}>Dashboard</button>
            {isDoctor && (
              <>
                <button onClick={() => navigate('/patients')}>Patients</button>
                <button onClick={() => navigate('/records')}>Records</button>
              </>
            )}
            {isPatient && (
              <button onClick={() => navigate('/my-records')}>My Records</button>
            )}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
