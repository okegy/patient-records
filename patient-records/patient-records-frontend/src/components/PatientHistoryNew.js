import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import './PatientHistory.css';

const PatientHistory = ({ patientId, isDoctorView = false }) => {
  const { user, token } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatientHistory();
  }, [patientId]);

  const fetchPatientHistory = async () => {
    try {
      setLoading(true);
      const endpoint = isDoctorView
        ? `http://localhost:3000/api/records/patient/${patientId}`
        : `http://localhost:3000/api/records/patient/${user.id}`;

      const response = await fetch(endpoint, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setHistory(data.records || []);
      } else {
        setError('Failed to fetch patient history');
      }
    } catch (err) {
      setError('Error fetching patient history');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#28a745';
      case 'completed': return '#007bff';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return '#dc3545';
      case 'high': return '#fd7e14';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading patient history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchPatientHistory} className="btn btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="patient-history">
      <div className="history-header">
        <h3>{isDoctorView ? 'Patient Medical History' : 'My Medical History'}</h3>
        <div className="history-stats">
          <span className="stat-item">
            <strong>{history.length}</strong> Total Records
          </span>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="no-records">
          <p>No medical records found.</p>
        </div>
      ) : (
        <div className="history-timeline">
          {history.map((record, index) => (
            <div key={record._id} className="history-item">
              <div className="history-date">
                <div className="date-circle">
                  {formatDate(record.record_date).split(' ')[0]}
                </div>
                <div className="date-details">
                  {formatDate(record.record_date)}
                </div>
              </div>

              <div className="history-content">
                <div className="history-card">
                  <div className="card-header">
                    <h4>{record.diagnosis}</h4>
                    <div className="status-badges">
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(record.status) }}
                      >
                        {record.status}
                      </span>
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(record.priority) }}
                      >
                        {record.priority}
                      </span>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="section">
                      <h5>Treatment</h5>
                      <p>{record.treatment}</p>
                    </div>

                    {record.notes && (
                      <div className="section">
                        <h5>Notes</h5>
                        <p>{record.notes}</p>
                      </div>
                    )}

                    {record.symptoms && record.symptoms.length > 0 && (
                      <div className="section">
                        <h5>Symptoms</h5>
                        <div className="symptoms-list">
                          {record.symptoms.map((symptom, idx) => (
                            <span key={idx} className="symptom-tag">{symptom}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {record.medications && record.medications.length > 0 && (
                      <div className="section">
                        <h5>Medications</h5>
                        <div className="medications-list">
                          {record.medications.map((med, idx) => (
                            <div key={idx} className="medication-item">
                              <strong>{med.name}</strong> - {med.dosage}
                              <br />
                              <small>Frequency: {med.frequency}</small>
                              {med.instructions && (
                                <><br /><small>Instructions: {med.instructions}</small></>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {record.vital_signs && (
                      <div className="section">
                        <h5>Vital Signs</h5>
                        <div className="vitals-grid">
                          {record.vital_signs.blood_pressure && (
                            <div className="vital-item">
                              <span className="vital-label">Blood Pressure:</span>
                              <span className="vital-value">
                                {record.vital_signs.blood_pressure.systolic}/{record.vital_signs.blood_pressure.diastolic} mmHg
                              </span>
                            </div>
                          )}
                          {record.vital_signs.heart_rate && (
                            <div className="vital-item">
                              <span className="vital-label">Heart Rate:</span>
                              <span className="vital-value">{record.vital_signs.heart_rate} bpm</span>
                            </div>
                          )}
                          {record.vital_signs.temperature && (
                            <div className="vital-item">
                              <span className="vital-label">Temperature:</span>
                              <span className="vital-value">{record.vital_signs.temperature}°F</span>
                            </div>
                          )}
                          {record.vital_signs.weight && (
                            <div className="vital-item">
                              <span className="vital-label">Weight:</span>
                              <span className="vital-value">{record.vital_signs.weight} lbs</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {record.follow_up_date && (
                      <div className="section">
                        <h5>Follow-up Date</h5>
                        <p className="follow-up-date">
                          {formatDate(record.follow_up_date)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="card-footer">
                    <small className="record-id">Record ID: {record._id}</small>
                    <small className="created-date">
                      Created: {formatDate(record.created_at)}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientHistory;
