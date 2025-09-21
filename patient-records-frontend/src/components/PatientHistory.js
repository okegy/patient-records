import React, { useState, useEffect } from 'react';
import './PatientHistory.css';

const PatientHistory = () => {
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMedicalHistory([
        {
          id: 1,
          date: '2024-01-15',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Hypertension Check',
          treatment: 'Blood pressure medication adjustment',
          notes: 'Patient showing improvement. Continue current medication.',
          status: 'completed',
          priority: 'medium'
        },
        {
          id: 2,
          date: '2024-01-10',
          type: 'Blood Test',
          doctor: 'Dr. Robert Chen',
          diagnosis: 'Routine Checkup',
          treatment: 'Standard blood panel',
          notes: 'All results within normal range.',
          status: 'completed',
          priority: 'low'
        },
        {
          id: 3,
          date: '2023-12-20',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Annual Physical',
          treatment: 'General health assessment',
          notes: 'Overall good health. Recommend regular exercise.',
          status: 'completed',
          priority: 'low'
        },
        {
          id: 4,
          date: '2023-12-15',
          type: 'X-Ray',
          doctor: 'Dr. Sarah Wilson',
          diagnosis: 'Chest X-Ray',
          treatment: 'Imaging for respiratory assessment',
          notes: 'Clear chest X-ray. No abnormalities detected.',
          status: 'completed',
          priority: 'medium'
        },
        {
          id: 5,
          date: '2023-11-28',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Follow-up Visit',
          treatment: 'Medication review',
          notes: 'Patient reports feeling better. Continue treatment plan.',
          status: 'completed',
          priority: 'medium'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredHistory = medicalHistory.filter(record => {
    if (filter === 'all') return true;
    return record.type.toLowerCase().includes(filter.toLowerCase());
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      case 'urgent': return 'error';
      default: return 'secondary';
    }
  };

  return (
    <div className="patient-history">
      <div className="history-header">
        <div className="header-content">
          <h1>Medical History</h1>
          <p className="header-subtitle">Complete record of your medical visits and treatments</p>
        </div>
        <div className="header-actions">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Records</option>
            <option value="consultation">Consultations</option>
            <option value="test">Tests</option>
            <option value="x-ray">X-Rays</option>
          </select>
          <button className="btn btn-secondary">
            <span>📄</span>
            Export
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading medical history...</p>
        </div>
      ) : (
        <div className="history-content">
          <div className="history-stats">
            <div className="stat-card">
              <div className="stat-icon">📋</div>
              <div className="stat-info">
                <div className="stat-number">{medicalHistory.length}</div>
                <div className="stat-label">Total Records</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👩‍⚕️</div>
              <div className="stat-info">
                <div className="stat-number">
                  {new Set(medicalHistory.map(r => r.doctor)).size}
                </div>
                <div className="stat-label">Healthcare Providers</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <div className="stat-number">
                  {Math.ceil((new Date() - new Date(medicalHistory[medicalHistory.length - 1]?.date)) / (1000 * 60 * 60 * 24))}
                </div>
                <div className="stat-label">Days Since Last Visit</div>
              </div>
            </div>
          </div>

          <div className="history-timeline">
            {filteredHistory.map((record, index) => (
              <div key={record.id} className={`timeline-item priority-${record.priority}`}>
                <div className="timeline-marker">
                  <div className="marker-icon">
                    {record.type === 'Consultation' ? '👩‍⚕️' :
                     record.type === 'Blood Test' ? '🩸' :
                     record.type === 'X-Ray' ? '🩻' : '📋'}
                  </div>
                </div>
                <div className="timeline-content">
                  <div className="record-header">
                    <div className="record-type">
                      <h3>{record.type}</h3>
                      <span className={`status-badge status-${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    </div>
                    <div className="record-date">
                      {new Date(record.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>

                  <div className="record-details">
                    <div className="detail-row">
                      <span className="detail-label">Healthcare Provider:</span>
                      <span className="detail-value">{record.doctor}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Diagnosis:</span>
                      <span className="detail-value">{record.diagnosis}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Treatment:</span>
                      <span className="detail-value">{record.treatment}</span>
                    </div>
                    {record.notes && (
                      <div className="detail-row">
                        <span className="detail-label">Notes:</span>
                        <span className="detail-value notes">{record.notes}</span>
                      </div>
                    )}
                  </div>

                  <div className="record-actions">
                    <button className="btn btn-sm btn-primary">View Details</button>
                    <button className="btn btn-sm btn-secondary">Print</button>
                    <span className={`priority-indicator priority-${getPriorityColor(record.priority)}`}>
                      {record.priority} priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredHistory.length === 0 && (
            <div className="no-records">
              <div className="no-data-icon">📋</div>
              <h3>No records found</h3>
              <p>No medical records match your current filter criteria.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PatientHistory;
