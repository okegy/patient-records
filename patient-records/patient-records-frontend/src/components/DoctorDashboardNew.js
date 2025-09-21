import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/patients/stats/overview', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard">
      <h2>Doctor Dashboard</h2>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Patients</h3>
          <p>{stats.totalPatients || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Doctors</h3>
          <p>{stats.totalDoctors || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Recent Patients</h3>
          <p>{stats.recentPatients || 0}</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <div className="action-card">
          <h3>Patient Management</h3>
          <p>View and manage patient information</p>
          <Link to="/patients" className="btn btn-primary">
            View Patients
          </Link>
        </div>

        <div className="action-card">
          <h3>Medical Records</h3>
          <p>Access and manage medical records</p>
          <Link to="/records" className="btn btn-primary">
            View Records
          </Link>
        </div>

        <div className="action-card">
          <h3>Patient History</h3>
          <p>View detailed patient medical history</p>
          <Link to="/patient-history/all" className="btn btn-primary">
            View History
          </Link>
        </div>
      </div>

      <p>Welcome to the Patient Records Management System. Use the navigation above to manage patients and records.</p>
    </div>
  );
};

export default DoctorDashboard;
