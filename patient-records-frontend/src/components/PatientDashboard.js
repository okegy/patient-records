import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert, ProgressBar } from 'react-bootstrap';
import './PatientDashboard.css';
import VoiceSearch from './VoiceSearch';

const PatientDashboard = () => {
  const [patientInfo, setPatientInfo] = useState(null);
  const [recentRecords, setRecentRecords] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPatientInfo({
        name: 'John Doe',
        id: 'PAT001',
        dateOfBirth: '1990-05-15',
        phone: '+1 (555) 123-4567',
        email: 'john.doe@example.com',
        emergencyContact: 'Jane Doe - +1 (555) 987-6543',
        lastVisit: '2024-01-10',
        nextAppointment: '2024-01-25',
        age: 33,
        bloodType: 'A+',
        allergies: ['Penicillin', 'Shellfish'],
        medications: ['Lisinopril 10mg', 'Metformin 500mg']
      });

      setRecentRecords([
        {
          id: 1,
          date: '2024-01-10',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Hypertension Check',
          status: 'completed',
          notes: 'Blood pressure stable at 120/80. Continue current medication.',
          vitals: { bp: '120/80', hr: '72', temp: '98.6°F' }
        },
        {
          id: 2,
          date: '2024-01-05',
          type: 'Blood Test',
          doctor: 'Dr. Robert Chen',
          diagnosis: 'Routine Checkup',
          status: 'completed',
          notes: 'All blood work within normal ranges.',
          vitals: { glucose: '95 mg/dL', cholesterol: '180 mg/dL' }
        },
        {
          id: 3,
          date: '2023-12-20',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Annual Physical',
          status: 'completed',
          notes: 'Overall health excellent. Recommend continued exercise routine.',
          vitals: { bp: '118/78', hr: '68', weight: '175 lbs' }
        }
      ]);

      setUpcomingAppointments([
        {
          id: 1,
          date: '2024-01-25',
          time: '10:00 AM',
          type: 'Follow-up Consultation',
          doctor: 'Dr. Emily Johnson',
          location: 'Room 205',
          duration: '30 minutes',
          reason: 'Blood pressure follow-up'
        },
        {
          id: 2,
          date: '2024-02-15',
          time: '2:30 PM',
          type: 'Dental Checkup',
          doctor: 'Dr. Sarah Miller',
          location: 'Dental Wing',
          duration: '45 minutes',
          reason: 'Routine cleaning'
        }
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Filter records based on search query
    if (query.trim()) {
      const filtered = recentRecords.filter(record =>
        record.type.toLowerCase().includes(query.toLowerCase()) ||
        record.doctor.toLowerCase().includes(query.toLowerCase()) ||
        record.diagnosis.toLowerCase().includes(query.toLowerCase())
      );
      setRecentRecords(filtered);
    } else {
      // Reset to original list if search is empty
      setRecentRecords([
        {
          id: 1,
          date: '2024-01-10',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Hypertension Check',
          status: 'completed',
          notes: 'Blood pressure stable at 120/80. Continue current medication.',
          vitals: { bp: '120/80', hr: '72', temp: '98.6°F' }
        },
        {
          id: 2,
          date: '2024-01-05',
          type: 'Blood Test',
          doctor: 'Dr. Robert Chen',
          diagnosis: 'Routine Checkup',
          status: 'completed',
          notes: 'All blood work within normal ranges.',
          vitals: { glucose: '95 mg/dL', cholesterol: '180 mg/dL' }
        },
        {
          id: 3,
          date: '2023-12-20',
          type: 'Consultation',
          doctor: 'Dr. Emily Johnson',
          diagnosis: 'Annual Physical',
          status: 'completed',
          notes: 'Overall health excellent. Recommend continued exercise routine.',
          vitals: { bp: '118/78', hr: '68', weight: '175 lbs' }
        }
      ]);
    }
  };

  const InfoCard = ({ title, value, icon, subtitle, color = "primary" }) => (
    <Card className={`info-card border-0 shadow-lg hover-lift ${color}`}>
      <Card.Body className="d-flex align-items-center p-4">
        <div className="info-icon-wrapper me-4">
          <div className="info-icon">{icon}</div>
        </div>
        <div className="info-content flex-grow-1">
          <h6 className="info-title mb-2 text-muted">{title}</h6>
          <p className="info-value mb-1 fw-bold h5">{value}</p>
          {subtitle && <small className="info-subtitle text-muted">{subtitle}</small>}
        </div>
      </Card.Body>
    </Card>
  );

  const getStatusBadge = (status) => {
    const variants = {
      completed: { bg: 'success', text: 'Completed', icon: 'fas fa-check-circle' },
      pending: { bg: 'warning', text: 'Pending', icon: 'fas fa-clock' },
      scheduled: { bg: 'info', text: 'Scheduled', icon: 'fas fa-calendar' }
    };
    const config = variants[status] || variants.completed;
    return (
      <Badge bg={config.bg} className="d-flex align-items-center gap-1">
        <i className={config.icon}></i>
        {config.text}
      </Badge>
    );
  };

  const getRecordIcon = (type) => {
    const icons = {
      'Consultation': '👩‍⚕️',
      'Blood Test': '🩸',
      'X-Ray': '📊',
      'MRI': '🧠',
      'Surgery': '🔬',
      'Physical Therapy': '💪'
    };
    return icons[type] || '📋';
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  return (
    <div className="patient-dashboard">
      <Container fluid className="py-4">
        {/* Header Section */}
        <Row className="mb-5">
          <Col>
            <div className="dashboard-header">
              <div className="header-content">
                <div className="header-icon">🏥</div>
                <div>
                  <h1 className="display-4 fw-bold text-gradient mb-2">My Health Dashboard</h1>
                  <p className="lead text-muted mb-0">Comprehensive health management and medical records</p>
                </div>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  size="lg"
                  className="action-btn primary"
                >
                  <i className="fas fa-calendar-plus me-2"></i>
                  Book Appointment
                </Button>
                <Button
                  variant="outline-secondary"
                  size="lg"
                  className="action-btn secondary"
                >
                  <i className="fas fa-file-medical me-2"></i>
                  View All Records
                </Button>
              </div>
            </div>
          </Col>
        </Row>

        {/* Voice Search Section */}
        <Row className="mb-5">
          <Col>
            <Card className="voice-search-card border-0 shadow-lg">
              <Card.Body className="p-4">
                <div className="voice-search-header mb-3">
                  <h3 className="h5 mb-1">🔍 Smart Health Search</h3>
                  <p className="text-muted mb-0">Search medical records by type, doctor, or diagnosis</p>
                </div>
                <VoiceSearch
                  onSearch={handleSearch}
                  placeholder="Search medical records by type, doctor, or diagnosis..."
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {loading ? (
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-lg">
                <Card.Body className="text-center py-5">
                  <Spinner animation="border" variant="primary" className="mb-3" />
                  <h4 className="text-muted">Loading your health information...</h4>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        ) : (
          <>
            {/* Patient Information Cards */}
            <Row className="mb-5">
              <Col>
                <div className="patient-info-grid">
                  <InfoCard
                    title="Patient ID"
                    value={patientInfo.id}
                    icon="🆔"
                    subtitle="Your unique identifier"
                    color="primary"
                  />
                  <InfoCard
                    title="Age"
                    value={`${calculateAge(patientInfo.dateOfBirth)} years`}
                    icon="🎂"
                    subtitle={`Born ${new Date(patientInfo.dateOfBirth).toLocaleDateString()}`}
                    color="success"
                  />
                  <InfoCard
                    title="Phone"
                    value={patientInfo.phone}
                    icon="📞"
                    subtitle="Primary contact"
                    color="info"
                  />
                  <InfoCard
                    title="Emergency Contact"
                    value={patientInfo.emergencyContact}
                    icon="🚨"
                    subtitle="In case of emergency"
                    color="warning"
                  />
                </div>
              </Col>
            </Row>

            {/* Health Summary Cards */}
            <Row className="mb-5">
              <Col>
                <div className="health-summary-grid">
                  <Card className="health-card border-0 shadow-lg">
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="health-icon me-3">💊</div>
                        <div>
                          <h5 className="mb-1">Current Medications</h5>
                          <p className="text-muted mb-0">Active prescriptions</p>
                        </div>
                      </div>
                      <div className="medication-list">
                        {patientInfo.medications.map((med, index) => (
                          <div key={index} className="medication-item">
                            <span className="medication-name">{med}</span>
                            <Badge bg="primary" className="medication-badge">Active</Badge>
                          </div>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>

                  <Card className="health-card border-0 shadow-lg">
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="health-icon me-3">⚠️</div>
                        <div>
                          <h5 className="mb-1">Allergies</h5>
                          <p className="text-muted mb-0">Known allergies</p>
                        </div>
                      </div>
                      <div className="allergy-list">
                        {patientInfo.allergies.map((allergy, index) => (
                          <div key={index} className="allergy-item">
                            <span className="allergy-name">{allergy}</span>
                            <Badge bg="danger" className="allergy-badge">Alert</Badge>
                          </div>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>

                  <Card className="health-card border-0 shadow-lg">
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="health-icon me-3">🩸</div>
                        <div>
                          <h5 className="mb-1">Blood Type</h5>
                          <p className="text-muted mb-0">Blood group</p>
                        </div>
                      </div>
                      <div className="blood-type-display">
                        <div className="blood-type-badge">{patientInfo.bloodType}</div>
                        <p className="blood-type-info">Universal donor compatible</p>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              </Col>
            </Row>

            {/* Main Content */}
            <Row className="mb-5">
              {/* Recent Records */}
              <Col lg={8}>
                <Card className="records-card border-0 shadow-lg">
                  <Card.Header className="bg-white border-0 py-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h2 className="h4 mb-1">Recent Medical Records</h2>
                        <p className="text-muted mb-0">Your latest health visits and test results</p>
                      </div>
                      <div className="d-flex gap-2">
                        {searchQuery && (
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleSearch('')}
                            className="d-flex align-items-center"
                          >
                            <i className="fas fa-times me-1"></i>
                            Clear Search
                          </Button>
                        )}
                        <Button
                          variant="primary"
                          size="sm"
                          className="d-flex align-items-center"
                        >
                          <i className="fas fa-eye me-1"></i>
                          View All
                        </Button>
                      </div>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-0">
                    <div className="records-list">
                      {recentRecords.map((record) => (
                        <Card key={record.id} className="record-item border-0 border-bottom">
                          <Card.Body className="py-4">
                            <Row className="align-items-center">
                              <Col md={2}>
                                <div className="record-icon-wrapper">
                                  <div className="record-icon">{getRecordIcon(record.type)}</div>
                                </div>
                              </Col>
                              <Col md={6}>
                                <div className="record-details">
                                  <h5 className="record-type mb-2">{record.type}</h5>
                                  <p className="record-doctor mb-2 text-primary fw-medium">{record.doctor}</p>
                                  <p className="record-diagnosis mb-2 text-muted">{record.diagnosis}</p>
                                  {record.notes && (
                                    <p className="record-notes mb-2 small text-muted">
                                      <i className="fas fa-sticky-note me-1"></i>
                                      {record.notes}
                                    </p>
                                  )}
                                  {record.vitals && (
                                    <div className="record-vitals">
                                      {Object.entries(record.vitals).map(([key, value]) => (
                                        <Badge key={key} bg="light" text="dark" className="me-1">
                                          {key.toUpperCase()}: {value}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </Col>
                              <Col md={4}>
                                <div className="record-meta text-end">
                                  <div className="record-date mb-3">
                                    <div className="record-date-main">
                                      {new Date(record.date).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric'
                                      })}
                                    </div>
                                    <small className="record-date-relative text-muted">
                                      {Math.floor((new Date() - new Date(record.date)) / (1000 * 60 * 60 * 24))} days ago
                                    </small>
                                  </div>
                                  {getStatusBadge(record.status)}
                                </div>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Appointments */}
              <Col lg={4}>
                <Card className="appointments-card border-0 shadow-lg">
                  <Card.Header className="bg-white border-0 py-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h3 className="h5 mb-1">Upcoming Appointments</h3>
                        <p className="text-muted mb-0">Your scheduled visits</p>
                      </div>
                      <Badge bg="info" className="appointment-count">
                        {upcomingAppointments.length}
                      </Badge>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-0">
                    {upcomingAppointments.length > 0 ? (
                      <div className="appointments-list">
                        {upcomingAppointments.map((appointment) => (
                          <Card key={appointment.id} className="appointment-item border-0 border-bottom">
                            <Card.Body className="p-4">
                              <div className="d-flex align-items-start mb-3">
                                <div className="appointment-icon-wrapper me-3">
                                  <div className="appointment-icon">📅</div>
                                </div>
                                <div className="appointment-details flex-grow-1">
                                  <h6 className="appointment-type mb-1">{appointment.type}</h6>
                                  <p className="appointment-doctor mb-2 text-primary fw-medium">{appointment.doctor}</p>
                                  <div className="appointment-datetime mb-2">
                                    <div className="appointment-date">
                                      <i className="fas fa-calendar me-1"></i>
                                      {new Date(appointment.date).toLocaleDateString('en-US', {
                                        weekday: 'short',
                                        month: 'short',
                                        day: 'numeric'
                                      })}
                                    </div>
                                    <div className="appointment-time">
                                      <i className="fas fa-clock me-1"></i>
                                      {appointment.time} ({appointment.duration})
                                    </div>
                                  </div>
                                  <p className="appointment-location mb-2">
                                    <i className="fas fa-map-marker-alt me-1"></i>
                                    {appointment.location}
                                  </p>
                                  <p className="appointment-reason mb-0">
                                    <i className="fas fa-info-circle me-1"></i>
                                    {appointment.reason}
                                  </p>
                                </div>
                              </div>
                              <div className="appointment-actions d-flex gap-2">
                                <Button variant="outline-primary" size="sm" className="flex-fill">
                                  <i className="fas fa-edit me-1"></i>
                                  Reschedule
                                </Button>
                                <Button variant="outline-secondary" size="sm" className="flex-fill">
                                  <i className="fas fa-times me-1"></i>
                                  Cancel
                                </Button>
                              </div>
                            </Card.Body>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5">
                        <div className="no-data-icon mb-3">📅</div>
                        <h6 className="text-muted">No upcoming appointments</h6>
                        <p className="text-muted small mb-3">Schedule your next visit with your healthcare provider.</p>
                        <Button variant="primary" size="sm">
                          <i className="fas fa-calendar-plus me-1"></i>
                          Book Appointment
                        </Button>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Quick Actions */}
            <Row>
              <Col>
                <Card className="quick-actions-card border-0 shadow-lg">
                  <Card.Header className="bg-white border-0 py-3">
                    <h3 className="h5 mb-0">Quick Actions</h3>
                  </Card.Header>
                  <Card.Body className="p-4">
                    <Row className="g-3">
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-primary"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-file-medical"></i>
                          </div>
                          <span className="action-title">View Records</span>
                          <small className="action-desc text-muted">Access all records</small>
                        </Button>
                      </Col>
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-info"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-pills"></i>
                          </div>
                          <span className="action-title">Medications</span>
                          <small className="action-desc text-muted">Manage prescriptions</small>
                        </Button>
                      </Col>
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-success"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-chart-line"></i>
                          </div>
                          <span className="action-title">Health Summary</span>
                          <small className="action-desc text-muted">View health trends</small>
                        </Button>
                      </Col>
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-warning"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-phone"></i>
                          </div>
                          <span className="action-title">Contact Doctor</span>
                          <small className="action-desc text-muted">Get in touch</small>
                        </Button>
                      </Col>
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-danger"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-microphone"></i>
                          </div>
                          <span className="action-title">Voice Search</span>
                          <small className="action-desc text-muted">Search with voice</small>
                        </Button>
                      </Col>
                      <Col md={4} lg={2}>
                        <Button
                          variant="outline-secondary"
                          className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                        >
                          <div className="action-icon mb-3">
                            <i className="fas fa-volume-up"></i>
                          </div>
                          <span className="action-title">Audio Records</span>
                          <small className="action-desc text-muted">Listen to records</small>
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </div>
  );
};

export default PatientDashboard;
