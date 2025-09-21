import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';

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
      <p>Welcome to the Patient Records Management System. Use the navigation above to manage patients and records.</p>
    </div>
  );
};

export default DoctorDashboard;
