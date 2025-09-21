import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, Dropdown, Badge, Button, Offcanvas } from 'react-bootstrap';
import { AuthContext } from '../AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    if (user?.role === 'doctor') {
      return [
        { path: '/doctor-dashboard', label: 'Dashboard', icon: 'fas fa-chart-line', badge: null },
        { path: '/patient-history', label: 'Patient Records', icon: 'fas fa-file-medical', badge: null },
        { path: '/add-patient', label: 'Add Patient', icon: 'fas fa-user-plus', badge: null },
      ];
    } else {
      return [
        { path: '/patient-dashboard', label: 'My Dashboard', icon: 'fas fa-chart-line', badge: null },
        { path: '/patient-history', label: 'Medical History', icon: 'fas fa-file-medical', badge: null },
        { path: '/appointments', label: 'Appointments', icon: 'fas fa-calendar-alt', badge: '3' },
      ];
    }
  };

  const getUserInitials = () => {
    if (user?.name) {
      return user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return 'U';
  };

  const getRoleColor = () => {
    return user?.role === 'doctor' ? 'primary' : 'success';
  };

  const getRoleIcon = () => {
    return user?.role === 'doctor' ? 'fas fa-user-md' : 'fas fa-user';
  };

  return (
    <>
      <BootstrapNavbar bg="white" expand="lg" className="navbar-custom shadow-sm">
        <Container fluid>
          {/* Brand */}
          <BootstrapNavbar.Brand as={Link} to="/" className="navbar-brand-custom">
            <div className="brand-content">
              <div className="brand-icon">🏥</div>
              <div className="brand-text">
                <h3 className="brand-title">PatientCare Pro</h3>
                <small className="brand-subtitle">
                  {user?.role === 'doctor' ? 'Healthcare Provider Portal' : 'Patient Portal'}
                </small>
              </div>
            </div>
          </BootstrapNavbar.Brand>

          {/* Mobile Menu Toggle */}
          <Button
            variant="outline-secondary"
            className="mobile-toggle d-lg-none"
            onClick={() => setShowMobileMenu(true)}
          >
            <i className="fas fa-bars"></i>
          </Button>

          {/* Desktop Navigation */}
          <BootstrapNavbar.Collapse id="navbar-nav" className="d-none d-lg-flex">
            <Nav className="me-auto">
              {getNavItems().map((item) => (
                <Nav.Link
                  key={item.path}
                  as={Link}
                  to={item.path}
                  className={`nav-link-custom ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <i className={`${item.icon} me-2`}></i>
                  {item.label}
                  {item.badge && (
                    <Badge bg="danger" className="ms-2 nav-badge">
                      {item.badge}
                    </Badge>
                  )}
                </Nav.Link>
              ))}
            </Nav>

            {/* User Menu */}
            <Nav className="align-items-center">
              {/* Quick Actions */}
              <Dropdown align="end" className="me-3">
                <Dropdown.Toggle variant="outline-primary" size="sm" className="quick-actions-btn">
                  <i className="fas fa-plus me-1"></i>
                  Quick Actions
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {user?.role === 'doctor' ? (
                    <>
                      <Dropdown.Item as={Link} to="/add-patient">
                        <i className="fas fa-user-plus me-2"></i>
                        Add New Patient
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/reports">
                        <i className="fas fa-chart-bar me-2"></i>
                        Generate Report
                      </Dropdown.Item>
                    </>
                  ) : (
                    <>
                      <Dropdown.Item as={Link} to="/book-appointment">
                        <i className="fas fa-calendar-plus me-2"></i>
                        Book Appointment
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/prescriptions">
                        <i className="fas fa-pills me-2"></i>
                        View Prescriptions
                      </Dropdown.Item>
                    </>
                  )}
                </Dropdown.Menu>
              </Dropdown>

              {/* User Profile Dropdown */}
              <Dropdown align="end">
                <Dropdown.Toggle variant="light" className="user-dropdown">
                  <div className="user-info-header">
                    <div className="user-avatar">
                      {getUserInitials()}
                    </div>
                    <div className="user-details">
                      <div className="user-name">{user?.name || 'User'}</div>
                      <div className="user-role">
                        <i className={getRoleIcon()}></i>
                        <span className="ms-1">{user?.role === 'doctor' ? 'Doctor' : 'Patient'}</span>
                      </div>
                    </div>
                    <i className="fas fa-chevron-down dropdown-arrow"></i>
                  </div>
                </Dropdown.Toggle>
                <Dropdown.Menu className="user-menu">
                  <Dropdown.Header className="user-menu-header">
                    <div className="user-avatar-large">
                      {getUserInitials()}
                    </div>
                    <div>
                      <div className="user-name-large">{user?.name || 'User'}</div>
                      <div className="user-email">{user?.email || ''}</div>
                    </div>
                  </Dropdown.Header>
                  <Dropdown.Divider />
                  <Dropdown.Item as={Link} to="/profile">
                    <i className="fas fa-user me-2"></i>
                    My Profile
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/settings">
                    <i className="fas fa-cog me-2"></i>
                    Settings
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/help">
                    <i className="fas fa-question-circle me-2"></i>
                    Help & Support
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="logout-item">
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>

      {/* Mobile Menu */}
      <Offcanvas show={showMobileMenu} onHide={() => setShowMobileMenu(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <div className="brand-content">
              <div className="brand-icon">🏥</div>
              <div className="brand-text">
                <h5 className="brand-title">PatientCare Pro</h5>
                <small className="brand-subtitle">
                  {user?.role === 'doctor' ? 'Healthcare Provider' : 'Patient Portal'}
                </small>
              </div>
            </div>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            {getNavItems().map((item) => (
              <Nav.Link
                key={item.path}
                as={Link}
                to={item.path}
                className={`nav-link-mobile ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setShowMobileMenu(false)}
              >
                <i className={`${item.icon} me-3`}></i>
                {item.label}
                {item.badge && (
                  <Badge bg="danger" className="ms-auto">
                    {item.badge}
                  </Badge>
                )}
              </Nav.Link>
            ))}
          </Nav>

          <hr />

          <div className="mobile-user-info">
            <div className="user-avatar-mobile">
              {getUserInitials()}
            </div>
            <div className="user-details-mobile">
              <div className="user-name-mobile">{user?.name || 'User'}</div>
              <div className="user-email-mobile">{user?.email || ''}</div>
            </div>
          </div>

          <div className="mobile-actions">
            <Button variant="outline-primary" size="sm" className="w-100 mb-2">
              <i className="fas fa-cog me-2"></i>
              Settings
            </Button>
            <Button variant="outline-danger" size="sm" className="w-100" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Navbar;
