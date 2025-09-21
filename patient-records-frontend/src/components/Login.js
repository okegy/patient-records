import React, { useState, useContext } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, InputGroup } from 'react-bootstrap';
import { AuthContext } from '../AuthContext';
import './Login.css';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(credentials);
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Container fluid className="login-container">
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col lg={5} md={6} sm={8} xs={10}>
            <Card className="login-card border-0 shadow-lg">
              <Card.Body className="p-5">
                {/* Header */}
                <div className="text-center mb-4">
                  <div className="login-logo mb-3">
                    <div className="logo-icon">🏥</div>
                    <h1 className="logo-title">PatientCare Pro</h1>
                  </div>
                  <p className="login-subtitle text-muted">Secure Patient Records Management</p>
                </div>

                {/* Error Alert */}
                {error && (
                  <Alert variant="danger" className="mb-4 border-0">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </Alert>
                )}

                {/* Login Form */}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="form-label">Email Address</Form.Label>
                    <InputGroup>
                      <InputGroup.Text className="input-icon">
                        <i className="fas fa-user"></i>
                      </InputGroup.Text>
                      <Form.Control
                        type="email"
                        name="email"
                        value={credentials.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="form-input"
                        required
                        disabled={loading}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="form-label">Password</Form.Label>
                    <InputGroup>
                      <InputGroup.Text className="input-icon">
                        <i className="fas fa-lock"></i>
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="form-input"
                        required
                        disabled={loading}
                      />
                    </InputGroup>
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100 login-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        Signing In...
                      </>
                    ) : (
                      <>
                        Sign In
                        <i className="fas fa-arrow-right ms-2"></i>
                      </>
                    )}
                  </Button>
                </Form>

                {/* Demo Credentials */}
                <div className="demo-credentials mt-4">
                  <h5 className="demo-title mb-3">Demo Credentials</h5>
                  <Row className="g-3">
                    <Col md={6}>
                      <Card className="credential-card border-0">
                        <Card.Body className="p-3 text-center">
                          <div className="credential-role mb-2">
                            <i className="fas fa-user-md text-primary"></i>
                            <strong className="ms-2">Doctor</strong>
                          </div>
                          <small className="credential-email text-muted d-block">
                            emily.johnson@hospital.com
                          </small>
                          <small className="credential-password text-muted d-block">
                            password123
                          </small>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={6}>
                      <Card className="credential-card border-0">
                        <Card.Body className="p-3 text-center">
                          <div className="credential-role mb-2">
                            <i className="fas fa-user text-success"></i>
                            <strong className="ms-2">Patient</strong>
                          </div>
                          <small className="credential-email text-muted d-block">
                            john.doe@example.com
                          </small>
                          <small className="credential-password text-muted d-block">
                            password123
                          </small>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </div>

                {/* Features */}
                <div className="features-section mt-4 pt-4 border-top">
                  <Row className="text-center g-3">
                    <Col xs={4}>
                      <div className="feature-item">
                        <i className="fas fa-shield-alt feature-icon text-primary"></i>
                        <small className="feature-text d-block">Secure</small>
                      </div>
                    </Col>
                    <Col xs={4}>
                      <div className="feature-item">
                        <i className="fas fa-microphone feature-icon text-info"></i>
                        <small className="feature-text d-block">Voice Search</small>
                      </div>
                    </Col>
                    <Col xs={4}>
                      <div className="feature-item">
                        <i className="fas fa-chart-line feature-icon text-success"></i>
                        <small className="feature-text d-block">Analytics</small>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
