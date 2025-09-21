import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';

const PatientDashboard = () => {
  const { user, token } = useAuth();
  const [patient, setPatient] = useState({});

  useEffect(() => {
    fetchPatient();
  }, []);

  const fetchPatient = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/patients/${user.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setPatient(data.patient);
      }
    } catch (error) {
      console.error('Error fetching patient:', error);
    }
  };

  return (
    <div className="dashboard">
      <h2>Patient Dashboard</h2>
      <div className="patient-info">
        <h3>Your Information</h3>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Email:</strong> {patient.email}</p>
        <p><strong>Phone:</strong> {patient.phone}</p>
        <p><strong>Date of Birth:</strong> {patient.date_of_birth ? new Date(patient.date_of_birth).toLocaleDateString() : ''}</p>
        <p><strong>Address:</strong> {patient.address}</p>
      </div>
      <p>Use the navigation to view your medical records.</p>
    </div>
  );
};

export default PatientDashboard;
