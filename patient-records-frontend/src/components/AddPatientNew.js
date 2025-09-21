import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col, Card, ProgressBar, Alert, Spinner } from 'react-bootstrap';
import './AddPatient.css';
import apiService from '../services/apiService';

const AddPatientNew = ({ onClose, onSave }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    // Basic Information
    fullName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    // Contact Information
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelationship: '',
    // Medical Information
    bloodType: '',
    height: '',
    weight: '',
    allergies: '',
    medicalConditions: '',
    currentMedications: '',
    // Insurance Information
    insuranceProvider: '',
    policyNumber: '',
    groupNumber: ''
  });

  const steps = [
    { id: 1, title: 'Basic Information', icon: '👤' },
    { id: 2, title: 'Contact Details', icon: '📍' },
    { id: 3, title: 'Medical Information', icon: '⚕️' },
    { id: 4, title: 'Insurance Details', icon: '📋' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.fullName && formData.age && formData.gender && formData.phone && formData.email;
      case 2:
        return formData.address && formData.emergencyContactName && formData.emergencyContactPhone;
      case 3:
        return formData.bloodType && formData.height && formData.weight;
      case 4:
        return formData.insuranceProvider && formData.policyNumber;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    } else {
      setError('Please fill in all required fields');
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      // First, create a user account for the patient
      const userData = {
        name: formData.fullName,
        email: formData.email,
        password: 'TempPass123!', // Temporary password - should be changed by patient
        role: 'patient',
        phone: formData.phone,
        dateOfBirth: new Date(new Date().getFullYear() - parseInt(formData.age), 0, 1).toISOString(),
        gender: formData.gender,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContactName,
          relationship: formData.emergencyContactRelationship,
          phone: formData.emergencyContactPhone
        }
      };

      const userResponse = await apiService.register(userData);

      if (!userResponse.success) {
        throw new Error(userResponse.message || 'Failed to create user account');
      }

      // Create patient record
      const patientData = {
        userId: userResponse.data.user.id,
        diagnosis: formData.medicalConditions || 'General Check-up',
        treatment: 'Initial consultation and assessment',
        notes: 'New patient registration',
        medications: formData.currentMedications.split(',').map(med => ({
          name: med.trim(),
          dosage: 'As prescribed',
          frequency: 'As needed',
          duration: 'Until next visit',
          instructions: 'Follow doctor instructions'
        })).filter(med => med.name),
        vitalSigns: {
          bloodPressure: { systolic: 120, diastolic: 80 },
          heartRate: 72,
          temperature: 98.6,
          weight: parseFloat(formData.weight),
          height: parseFloat(formData.height),
          bmi: parseFloat(formData.weight) / Math.pow(parseFloat(formData.height) / 100, 2),
          oxygenSaturation: 98
        },
        symptoms: [],
        allergies: formData.allergies.split(',').map(allergy => allergy.trim()).filter(allergy => allergy),
        followUpDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        priority: 'medium',
        status: 'active'
      };

      const patientResponse = await apiService.createPatient(patientData);

      if (!patientResponse.success) {
        throw new Error(patientResponse.message || 'Failed to create patient record');
      }

      const newPatient = {
        id: patientResponse.data.patient._id,
        name: formData.fullName,
        age: parseInt(formData.age),
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContactName,
          phone: formData.emergencyContactPhone,
          relationship: formData.emergencyContactRelationship
        },
        bloodType: formData.bloodType,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        allergies: formData.allergies.split(',').map(a => a.trim()).filter(a => a),
        conditions: formData.medicalConditions.split(',').map(c => c.trim()).filter(c => c),
        medications: formData.currentMedications.split(',').map(m => m.trim()).filter(m => m),
        insurance: {
          provider: formData.insuranceProvider,
          policyNumber: formData.policyNumber,
          groupNumber: formData.groupNumber
        },
        lastVisit: new Date().toISOString().split('T')[0],
        status: 'active',
        priority: 'medium',
        condition: formData.medicalConditions || 'General Check-up'
      };

      onSave(newPatient);
      onClose();
    } catch (error) {
      console.error('Error creating patient:', error);
      setError(error.message || 'Failed to save patient. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <h3>Basic Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={error ? 'error' : ''}
                  placeholder="Enter patient's full name"
                />
              </div>

              <div className="form-group">
                <label>Age *</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className={error ? 'error' : ''}
                  placeholder="Enter age"
                  min="0"
                  max="150"
                />
              </div>

              <div className="form-group">
                <label>Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className={error ? 'error' : ''}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={error ? 'error' : ''}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={error ? 'error' : ''}
                  placeholder="Enter email address"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <h3>Contact Information</h3>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Address *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className={error ? 'error' : ''}
                  placeholder="Enter full address"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact Name</label>
                <input
                  type="text"
                  value={formData.emergencyContactName}
                  onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                  placeholder="Enter emergency contact name"
                />
              </div>

              <div className="form-group">
                <label>Relationship</label>
                <input
                  type="text"
                  value={formData.emergencyContactRelationship}
                  onChange={(e) => handleInputChange('emergencyContactRelationship', e.target.value)}
                  placeholder="e.g., Spouse, Parent, Sibling"
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact Phone</label>
                <input
                  type="tel"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                  placeholder="Enter emergency contact phone"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <h3>Medical Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Blood Type</label>
                <select
                  value={formData.bloodType}
                  onChange={(e) => handleInputChange('bloodType', e.target.value)}
                >
                  <option value="">Select blood type</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleInputChange('height', e.target.value)}
                  placeholder="e.g., 170"
                  min="50"
                  max="250"
                />
              </div>

              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  placeholder="e.g., 70"
                  min="20"
                  max="300"
                />
              </div>

              <div className="form-group full-width">
                <label>Allergies</label>
                <textarea
                  value={formData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  placeholder="List any known allergies (optional)"
                  rows="2"
                />
              </div>

              <div className="form-group full-width">
                <label>Medical Conditions</label>
                <textarea
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange('medicalConditions', e.target.value)}
                  placeholder="List any medical conditions (optional)"
                  rows="2"
                />
              </div>

              <div className="form-group full-width">
                <label>Current Medications</label>
                <textarea
                  value={formData.currentMedications}
                  onChange={(e) => handleInputChange('currentMedications', e.target.value)}
                  placeholder="List current medications (optional)"
                  rows="2"
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <h3>Insurance Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Insurance Provider</label>
                <input
                  type="text"
                  value={formData.insuranceProvider}
                  onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
                  placeholder="e.g., Blue Cross Blue Shield"
                />
              </div>

              <div className="form-group">
                <label>Policy Number</label>
                <input
                  type="text"
                  value={formData.policyNumber}
                  onChange={(e) => handleInputChange('policyNumber', e.target.value)}
                  placeholder="Enter policy number"
                />
              </div>

              <div className="form-group">
                <label>Group Number</label>
                <input
                  type="text"
                  value={formData.groupNumber}
                  onChange={(e) => handleInputChange('groupNumber', e.target.value)}
                  placeholder="Enter group number"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="add-patient-modal">
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-content">
        <div className="modal-header">
          <div className="header-content">
            <h2>Add New Patient</h2>
            <p>Enter patient information step by step</p>
          </div>
          <button className="btn btn-ghost" onClick={onClose}>
            X
          </button>
        </div>

        <div className="modal-body">
          <div className="step-indicator">
            {steps.map((step, index) => (
              <div key={step.id} className="step-wrapper">
                <div className={`step ${currentStep >= step.id ? 'active' : ''}`}>
                  {step.icon}
                </div>
                <div className="step-label">{step.title}</div>
              </div>
            ))}
          </div>

          <div className="step-content-container">
            {error && <Alert variant="danger">{error}</Alert>}
            {renderStepContent()}
          </div>
        </div>

        <div className="modal-footer">
          <div className="step-actions">
            {currentStep > 1 && (
              <button
                className="btn btn-secondary"
                onClick={handlePrevious}
                disabled={loading}
              >
                Previous
              </button>
            )}

            {currentStep < steps.length ? (
              <button
                className="btn btn-primary"
                onClick={handleNext}
              >
                Next
              </button>
            ) : (
              <button
                className="btn btn-success"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Adding Patient...
                  </>
                ) : (
                  'Add Patient'
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPatientNew;
