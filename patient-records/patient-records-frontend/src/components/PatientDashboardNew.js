import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Link } from 'react-router-dom';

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
        <div className="info-grid">
          <div className="info-item">
            <strong>Name:</strong> {patient.name}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {patient.email}
          </div>
          <div className="info-item">
            <strong>Phone:</strong> {patient.phone}
          </div>
          <div className="info-item">
            <strong>Date of Birth:</strong> {patient.date_of_birth ? new Date(patient.date_of_birth).toLocaleDateString() : ''}
          </div>
          <div className="info-item">
            <strong>Address:</strong> {patient.address}
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <div className="action-card">
          <h3>My Medical Records</h3>
          <p>View your complete medical history</p>
          <Link to="/my-records" className="btn btn-primary">
            View Records
          </Link>
        </div>

        <div className="action-card">
          <h3>My History</h3>
          <p>Access your detailed medical history</p>
          <Link to="/my-history" className="btn btn-primary">
            View History
          </Link>
        </div>

        <div className="action-card">
          <h3>Emergency Contact</h3>
          <p>Your emergency contact information</p>
          <div className="emergency-info">
            {patient.emergency_contact && (
              <>
                <p><strong>{patient.emergency_contact.name}</strong></p>
                <p>Phone: {patient.emergency_contact.phone}</p>
                <p>Relationship: {patient.emergency_contact.relationship}</p>
              </>
            )}
          </div>
        </div>
      </div>

      <p>Use the navigation to view your medical records and history.</p>
    </div>
  );
};

export default PatientDashboard;
