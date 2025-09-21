import React, { useState, useEffect } from 'react';
import './PatientDetails.css';

const PatientDetails = ({ patientId, onClose }) => {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    // Simulate API call to get patient details
    setTimeout(() => {
      const mockPatient = {
        id: patientId || 1,
        name: 'John Doe',
        age: 35,
        gender: 'Male',
        phone: '+1 (555) 123-4567',
        email: 'john.doe@email.com',
        address: '123 Main St, City, State 12345',
        emergencyContact: {
          name: 'Jane Doe',
          relationship: 'Wife',
          phone: '+1 (555) 987-6543'
        },
        medicalInfo: {
          bloodType: 'A+',
          allergies: ['Penicillin', 'Shellfish'],
          conditions: ['Hypertension', 'Type 2 Diabetes'],
          medications: ['Metformin 500mg', 'Lisinopril 10mg'],
          height: '5\'10"',
          weight: '180 lbs',
          bmi: '25.8'
        },
        insurance: {
          provider: 'Blue Cross Blue Shield',
          policyNumber: 'BCBS123456789',
          groupNumber: 'GRP001'
        },
        appointments: [
          {
            id: 1,
            date: '2024-01-20',
            time: '10:00 AM',
            type: 'Regular Checkup',
            doctor: 'Dr. Emily Johnson',
            status: 'completed',
            notes: 'Blood pressure stable, continue current medication.'
          },
          {
            id: 2,
            date: '2024-02-15',
            time: '2:30 PM',
            type: 'Follow-up',
            doctor: 'Dr. Emily Johnson',
            status: 'scheduled',
            notes: ''
          }
        ],
        testResults: [
          {
            id: 1,
            date: '2024-01-15',
            type: 'Blood Panel',
            results: 'All values within normal range',
            status: 'normal'
          },
          {
            id: 2,
            date: '2024-01-10',
            type: 'Cholesterol',
            results: 'Total: 180, LDL: 110, HDL: 45',
            status: 'normal'
          }
        ]
      };
      setPatient(mockPatient);
      setEditForm(mockPatient);
      setLoading(false);
    }, 1000);
  }, [patientId]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setPatient(editForm);
    setIsEditing(false);
    // Here you would typically make an API call to save the changes
  };

  const handleCancel = () => {
    setEditForm(patient);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (parentField, field, value) => {
    setEditForm(prev => ({
      ...prev,
      [parentField]: {
        ...prev[parentField],
        [field]: value
      }
    }));
  };

  if (loading) {
    return (
      <div className="patient-details-modal">
        <div className="modal-backdrop" onClick={onClose}></div>
        <div className="modal-content">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading patient details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="patient-details-modal">
        <div className="modal-backdrop" onClick={onClose}></div>
        <div className="modal-content">
          <div className="error-container">
            <h3>Patient not found</h3>
            <p>The requested patient could not be found.</p>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-details-modal">
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-content">
        <div className="modal-header">
          <div className="patient-header-info">
            <div className="patient-avatar">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="patient-basic-info">
              <h1>{patient.name}</h1>
              <div className="patient-meta">
                <span className="meta-item">Age: {patient.age}</span>
                <span className="meta-item">Gender: {patient.gender}</span>
                <span className="meta-item">ID: {patient.id}</span>
              </div>
            </div>
          </div>
          <div className="modal-actions">
            {!isEditing ? (
              <>
                <button className="btn btn-primary" onClick={handleEdit}>
                  ✏️ Edit Patient
                </button>
                <button className="btn btn-secondary">
                  📄 Export Records
                </button>
                <button className="btn btn-danger">
                  🗑️ Delete Patient
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-success" onClick={handleSave}>
                  💾 Save Changes
                </button>
                <button className="btn btn-secondary" onClick={handleCancel}>
                  ❌ Cancel
                </button>
              </>
            )}
            <button className="btn btn-ghost" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="tabs">
            <div className="tab-headers">
              {['overview', 'medical', 'appointments', 'tests', 'insurance'].map(tab => (
                <button
                  key={tab}
                  className={`tab-header ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === 'overview' && (
                <div className="tab-panel">
                  <div className="info-grid">
                    <div className="info-section">
                      <h3>Contact Information</h3>
                      <div className="info-items">
                        <div className="info-item">
                          <label>Phone:</label>
                          {isEditing ? (
                            <input
                              type="tel"
                              value={editForm.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                            />
                          ) : (
                            <span>{patient.phone}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Email:</label>
                          {isEditing ? (
                            <input
                              type="email"
                              value={editForm.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                            />
                          ) : (
                            <span>{patient.email}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Address:</label>
                          {isEditing ? (
                            <textarea
                              value={editForm.address}
                              onChange={(e) => handleInputChange('address', e.target.value)}
                            />
                          ) : (
                            <span>{patient.address}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="info-section">
                      <h3>Emergency Contact</h3>
                      <div className="info-items">
                        <div className="info-item">
                          <label>Name:</label>
                          {isEditing ? (
                            <input
                              value={editForm.emergencyContact?.name || ''}
                              onChange={(e) => handleNestedInputChange('emergencyContact', 'name', e.target.value)}
                            />
                          ) : (
                            <span>{patient.emergencyContact.name}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Relationship:</label>
                          {isEditing ? (
                            <input
                              value={editForm.emergencyContact?.relationship || ''}
                              onChange={(e) => handleNestedInputChange('emergencyContact', 'relationship', e.target.value)}
                            />
                          ) : (
                            <span>{patient.emergencyContact.relationship}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Phone:</label>
                          {isEditing ? (
                            <input
                              type="tel"
                              value={editForm.emergencyContact?.phone || ''}
                              onChange={(e) => handleNestedInputChange('emergencyContact', 'phone', e.target.value)}
                            />
                          ) : (
                            <span>{patient.emergencyContact.phone}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'medical' && (
                <div className="tab-panel">
                  <div className="info-grid">
                    <div className="info-section">
                      <h3>Medical Information</h3>
                      <div className="info-items">
                        <div className="info-item">
                          <label>Blood Type:</label>
                          {isEditing ? (
                            <input
                              value={editForm.medicalInfo?.bloodType || ''}
                              onChange={(e) => handleNestedInputChange('medicalInfo', 'bloodType', e.target.value)}
                            />
                          ) : (
                            <span>{patient.medicalInfo.bloodType}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Height:</label>
                          {isEditing ? (
                            <input
                              value={editForm.medicalInfo?.height || ''}
                              onChange={(e) => handleNestedInputChange('medicalInfo', 'height', e.target.value)}
                            />
                          ) : (
                            <span>{patient.medicalInfo.height}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>Weight:</label>
                          {isEditing ? (
                            <input
                              value={editForm.medicalInfo?.weight || ''}
                              onChange={(e) => handleNestedInputChange('medicalInfo', 'weight', e.target.value)}
                            />
                          ) : (
                            <span>{patient.medicalInfo.weight}</span>
                          )}
                        </div>
                        <div className="info-item">
                          <label>BMI:</label>
                          <span>{patient.medicalInfo.bmi}</span>
                        </div>
                      </div>
                    </div>

                    <div className="info-section">
                      <h3>Conditions & Allergies</h3>
                      <div className="info-items">
                        <div className="info-item">
                          <label>Conditions:</label>
                          <div className="tags">
                            {patient.medicalInfo.conditions.map((condition, index) => (
                              <span key={index} className="tag">{condition}</span>
                            ))}
                          </div>
                        </div>
                        <div className="info-item">
                          <label>Allergies:</label>
                          <div className="tags">
                            {patient.medicalInfo.allergies.map((allergy, index) => (
                              <span key={index} className="tag warning">{allergy}</span>
                            ))}
                          </div>
                        </div>
                        <div className="info-item">
                          <label>Medications:</label>
                          <div className="tags">
                            {patient.medicalInfo.medications.map((medication, index) => (
                              <span key={index} className="tag success">{medication}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'appointments' && (
                <div className="tab-panel">
                  <div className="appointments-list">
                    {patient.appointments.map(appointment => (
                      <div key={appointment.id} className="appointment-card">
                        <div className="appointment-header">
                          <h4>{appointment.type}</h4>
                          <span className={`status-badge ${appointment.status}`}>
                            {appointment.status}
                          </span>
                        </div>
                        <div className="appointment-details">
                          <p><strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}</p>
                          <p><strong>Time:</strong> {appointment.time}</p>
                          <p><strong>Doctor:</strong> {appointment.doctor}</p>
                          {appointment.notes && <p><strong>Notes:</strong> {appointment.notes}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'tests' && (
                <div className="tab-panel">
                  <div className="tests-list">
                    {patient.testResults.map(test => (
                      <div key={test.id} className="test-card">
                        <div className="test-header">
                          <h4>{test.type}</h4>
                          <span className={`status-badge ${test.status}`}>
                            {test.status}
                          </span>
                        </div>
                        <div className="test-details">
                          <p><strong>Date:</strong> {new Date(test.date).toLocaleDateString()}</p>
                          <p><strong>Results:</strong> {test.results}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'insurance' && (
                <div className="tab-panel">
                  <div className="info-section">
                    <h3>Insurance Information</h3>
                    <div className="info-items">
                      <div className="info-item">
                        <label>Provider:</label>
                        {isEditing ? (
                          <input
                            value={editForm.insurance?.provider || ''}
                            onChange={(e) => handleNestedInputChange('insurance', 'provider', e.target.value)}
                          />
                        ) : (
                          <span>{patient.insurance.provider}</span>
                        )}
                      </div>
                      <div className="info-item">
                        <label>Policy Number:</label>
                        {isEditing ? (
                          <input
                            value={editForm.insurance?.policyNumber || ''}
                            onChange={(e) => handleNestedInputChange('insurance', 'policyNumber', e.target.value)}
                          />
                        ) : (
                          <span>{patient.insurance.policyNumber}</span>
                        )}
                      </div>
                      <div className="info-item">
                        <label>Group Number:</label>
                        {isEditing ? (
                          <input
                            value={editForm.insurance?.groupNumber || ''}
                            onChange={(e) => handleNestedInputChange('insurance', 'groupNumber', e.target.value)}
                          />
                        ) : (
                          <span>{patient.insurance.groupNumber}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
