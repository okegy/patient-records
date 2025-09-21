import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, InputGroup, Alert, Spinner, Table, ProgressBar } from 'react-bootstrap';
import './DoctorDashboard.css';
import PatientDetails from './PatientDetails';
import AddPatient from './AddPatient';
import VoiceSearch from './VoiceSearch';
import apiService from '../services/apiService';

const DoctorDashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalRecords: 0,
    activeRecords: 0,
    urgentCases: 0
  });
  const [recentPatients, setRecentPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load patient statistics
      const statsResponse = await apiService.getPatientStats();
      if (statsResponse.success) {
        setStats(statsResponse.data.stats);
      }

      // Load recent patients
      const patientsResponse = await apiService.getPatients();
      if (patientsResponse.success) {
        setRecentPatients(patientsResponse.data.patients);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewPatient = (patientId) => {
    setSelectedPatient(patientId);
  };

  const handleClosePatientDetails = () => {
    setSelectedPatient(null);
  };

  const handleAddPatient = () => {
    setShowAddPatient(true);
  };

  const handleCloseAddPatient = () => {
    setShowAddPatient(false);
  };

  const handleSavePatient = (newPatient) => {
    setRecentPatients(prev => [newPatient, ...prev]);
    setStats(prev => ({
      ...prev,
      totalPatients: prev.totalPatients + 1,
      totalRecords: prev.totalRecords + 1
    }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Filter patients based on search query
    if (query.trim()) {
      const filtered = recentPatients.filter(patient =>
        patient.name.toLowerCase().includes(query.toLowerCase())
      );
      setRecentPatients(filtered);
    } else {
      // Reset to original list if search is empty
      setRecentPatients([
        { id: 1, name: 'John Doe', lastVisit: '2024-01-15', status: 'active', priority: 'medium', age: 45, condition: 'Hypertension' },
        { id: 2, name: 'Jane Smith', lastVisit: '2024-01-14', status: 'active', priority: 'high', age: 32, condition: 'Diabetes' },
        { id: 3, name: 'Mike Johnson', lastVisit: '2024-01-13', status: 'completed', priority: 'low', age: 28, condition: 'Check-up' },
        { id: 4, name: 'Sarah Wilson', lastVisit: '2024-01-12', status: 'active', priority: 'urgent', age: 67, condition: 'Cardiac Care' },
      ]);
    }
  };

  const StatCard = ({ title, value, icon, color, trend, progress }) => (
    <Card className={`stat-card border-0 shadow-lg hover-lift ${color}`}>
      <Card.Body className="d-flex align-items-center p-4">
        <div className="stat-icon-wrapper me-4">
          <div className="stat-icon">{icon}</div>
        </div>
        <div className="stat-content flex-grow-1">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h3 className="stat-value mb-0">
              {loading ? <Spinner animation="border" size="sm" /> : value.toLocaleString()}
            </h3>
            {trend && (
              <Badge bg="success" className="stat-trend">
                <i className="fas fa-arrow-up me-1"></i>
                {trend}
              </Badge>
            )}
          </div>
          <p className="stat-title mb-2 text-muted">{title}</p>
          {progress && (
            <ProgressBar
              now={progress}
              variant={color}
              className="stat-progress"
              style={{ height: '4px' }}
            />
          )}
        </div>
      </Card.Body>
    </Card>
  );

  const getPriorityBadge = (priority) => {
    const variants = {
      urgent: { bg: 'danger', icon: 'fas fa-exclamation-triangle' },
      high: { bg: 'warning', icon: 'fas fa-arrow-up' },
      medium: { bg: 'info', icon: 'fas fa-minus' },
      low: { bg: 'success', icon: 'fas fa-check' }
    };
    const config = variants[priority] || variants.medium;
    return (
      <Badge bg={config.bg} className="d-flex align-items-center gap-1">
        <i className={config.icon}></i>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </Badge>
    );
  };

  const getStatusBadge = (status) => {
    const variants = {
      active: { bg: 'success', text: 'Active' },
      completed: { bg: 'secondary', text: 'Completed' },
      pending: { bg: 'warning', text: 'Pending' }
    };
    const config = variants[status] || variants.active;
    return <Badge bg={config.bg}>{config.text}</Badge>;
  };

  return (
    <div className="doctor-dashboard">
      <Container fluid className="py-4">
        {/* Header Section */}
        <Row className="mb-5">
          <Col>
            <div className="dashboard-header">
              <div className="header-content">
                <div className="header-icon">👨‍⚕️</div>
                <div>
                  <h1 className="display-4 fw-bold text-gradient mb-2">Doctor Dashboard</h1>
                  <p className="lead text-muted mb-0">Comprehensive patient management and medical records</p>
                </div>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleAddPatient}
                  className="action-btn primary"
                >
                  <i className="fas fa-plus me-2"></i>
                  Add New Patient
                </Button>
                <Button
                  variant="outline-secondary"
                  size="lg"
                  className="action-btn secondary"
                >
                  <i className="fas fa-chart-bar me-2"></i>
                  Generate Report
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
                  <h3 className="h5 mb-1">🔍 Smart Patient Search</h3>
                  <p className="text-muted mb-0">Search by name, ID, or use voice commands</p>
                </div>
                <VoiceSearch
                  onSearch={handleSearch}
                  placeholder="Search patients by name, ID, or speak to search..."
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Statistics Cards */}
        <Row className="mb-5">
          <Col>
            <div className="stats-grid">
              <StatCard
                title="Total Patients"
                value={stats.totalPatients}
                icon="👥"
                color="primary"
                trend="12%"
                progress={78}
              />
              <StatCard
                title="Medical Records"
                value={stats.totalRecords}
                icon="📋"
                color="success"
                trend="8%"
                progress={65}
              />
              <StatCard
                title="Active Cases"
                value={stats.activeRecords}
                icon="⚕️"
                color="warning"
                trend="5 pending"
                progress={45}
              />
              <StatCard
                title="Urgent Cases"
                value={stats.urgentCases}
                icon="🚨"
                color="danger"
                trend="Needs attention"
                progress={23}
              />
            </div>
          </Col>
        </Row>

        {/* Main Content */}
        <Row className="mb-5">
          <Col>
            <Card className="patients-card border-0 shadow-lg">
              <Card.Header className="bg-white border-0 py-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h2 className="h4 mb-1">Recent Patients</h2>
                    <p className="text-muted mb-0">Manage and monitor your patient records</p>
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
                      onClick={handleAddPatient}
                      className="d-flex align-items-center"
                    >
                      <i className="fas fa-plus me-1"></i>
                      Add Patient
                    </Button>
                  </div>
                </div>
              </Card.Header>
              <Card.Body className="p-0">
                <div className="table-responsive">
                  <Table hover className="patients-table mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="border-0">Patient</th>
                        <th className="border-0">Age</th>
                        <th className="border-0">Condition</th>
                        <th className="border-0">Last Visit</th>
                        <th className="border-0">Status</th>
                        <th className="border-0">Priority</th>
                        <th className="border-0">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPatients.map((patient) => (
                        <tr key={patient.id} className="patient-row">
                          <td className="border-0">
                            <div className="d-flex align-items-center">
                              <div className="patient-avatar me-3">
                                {patient.name.charAt(0)}
                              </div>
                              <div>
                                <div className="patient-name fw-medium">{patient.name}</div>
                                <small className="text-muted">ID: {patient.id}</small>
                              </div>
                            </div>
                          </td>
                          <td className="border-0">
                            <span className="patient-age">{patient.age} years</span>
                          </td>
                          <td className="border-0">
                            <span className="patient-condition">{patient.condition}</span>
                          </td>
                          <td className="border-0">
                            <div>
                              <div className="patient-visit-date">
                                {new Date(patient.lastVisit).toLocaleDateString()}
                              </div>
                              <small className="text-muted">
                                {Math.floor((new Date() - new Date(patient.lastVisit)) / (1000 * 60 * 60 * 24))} days ago
                              </small>
                            </div>
                          </td>
                          <td className="border-0">
                            {getStatusBadge(patient.status)}
                          </td>
                          <td className="border-0">
                            {getPriorityBadge(patient.priority)}
                          </td>
                          <td className="border-0">
                            <div className="btn-group" role="group">
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => handleViewPatient(patient.id)}
                                className="action-btn-sm"
                              >
                                <i className="fas fa-eye me-1"></i>
                                View
                              </Button>
                              <Button
                                variant="outline-secondary"
                                size="sm"
                                className="action-btn-sm"
                              >
                                <i className="fas fa-edit me-1"></i>
                                Edit
                              </Button>
                              <Button
                                variant="outline-success"
                                size="sm"
                                className="action-btn-sm"
                              >
                                <i className="fas fa-file-medical me-1"></i>
                                Records
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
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
                      onClick={handleAddPatient}
                    >
                      <div className="action-icon mb-3">
                        <i className="fas fa-plus"></i>
                      </div>
                      <span className="action-title">Add Patient</span>
                      <small className="action-desc text-muted">Register new patient</small>
                    </Button>
                  </Col>
                  <Col md={4} lg={2}>
                    <Button
                      variant="outline-info"
                      className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                    >
                      <div className="action-icon mb-3">
                        <i className="fas fa-search"></i>
                      </div>
                      <span className="action-title">Search</span>
                      <small className="action-desc text-muted">Find patient records</small>
                    </Button>
                  </Col>
                  <Col md={4} lg={2}>
                    <Button
                      variant="outline-warning"
                      className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                    >
                      <div className="action-icon mb-3">
                        <i className="fas fa-calendar"></i>
                      </div>
                      <span className="action-title">Schedule</span>
                      <small className="action-desc text-muted">Book appointments</small>
                    </Button>
                  </Col>
                  <Col md={4} lg={2}>
                    <Button
                      variant="outline-success"
                      className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                    >
                      <div className="action-icon mb-3">
                        <i className="fas fa-phone"></i>
                      </div>
                      <span className="action-title">Contact</span>
                      <small className="action-desc text-muted">Call patient</small>
                    </Button>
                  </Col>
                  <Col md={4} lg={2}>
                    <Button
                      variant="outline-secondary"
                      className="w-100 h-100 p-4 d-flex flex-column align-items-center action-card"
                    >
                      <div className="action-icon mb-3">
                        <i className="fas fa-chart-line"></i>
                      </div>
                      <span className="action-title">Reports</span>
                      <small className="action-desc text-muted">View analytics</small>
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
                      <small className="action-desc text-muted">Use voice commands</small>
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Patient Details Modal */}
        {selectedPatient && (
          <PatientDetails
            patientId={selectedPatient}
            onClose={handleClosePatientDetails}
          />
        )}

        {/* Add Patient Modal */}
        {showAddPatient && (
          <AddPatient
            onClose={handleCloseAddPatient}
            onSave={handleSavePatient}
          />
        )}
      </Container>
    </div>
  );
};

export default DoctorDashboard;
