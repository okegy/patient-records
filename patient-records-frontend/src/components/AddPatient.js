import React, { useState } from 'react';
import './AddPatient.css';

const AddPatient = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    },
    medicalInfo: {
      bloodType: '',
      allergies: '',
      conditions: '',
      medications: '',
      height: '',
      weight: ''
    },
    insurance: {
      provider: '',
      policyNumber: '',
      groupNumber: ''
    }
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const totalSteps = 4;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleNestedInputChange = (parentField, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parentField]: {
        ...prev[parentField],
        [field]: value
      }
    }));
    // Clear error when user starts typing
    if (errors[`${parentField}.${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`${parentField}.${field}`]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.age) newErrors.age = 'Age is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        break;
      case 2:
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        break;
      case 3:
        // Medical info is optional
        break;
      case 4:
        // Insurance info is optional
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newPatient = {
        id: Date.now(), // Simple ID generation
        ...formData,
        dateAdded: new Date().toISOString(),
        status: 'active'
      };

      onSave(newPatient);
      onClose();
    } catch (error) {
      console.error('Error adding patient:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="step-indicator">
      {Array.from({ length: totalSteps }, (_, index) => (
        <div key={index} className="step-wrapper">
          <div className={`step ${currentStep >= index + 1 ? 'active' : ''}`}>
            {index + 1}
          </div>
          <div className="step-label">
            {index === 0 && 'Basic Info'}
            {index === 1 && 'Contact'}
            {index === 2 && 'Medical'}
            {index === 3 && 'Insurance'}
          </div>
        </div>
      ))}
    </div>
  );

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
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter patient's full name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Age *</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className={errors.age ? 'error' : ''}
                  placeholder="Enter age"
                  min="0"
                  max="150"
                />
                {errors.age && <span className="error-message">{errors.age}</span>}
              </div>

              <div className="form-group">
                <label>Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className={errors.gender ? 'error' : ''}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && <span className="error-message">{errors.gender}</span>}
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={errors.phone ? 'error' : ''}
                  placeholder="Enter phone number"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={errors.email ? 'error' : ''}
                  placeholder="Enter email address"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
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
                  className={errors.address ? 'error' : ''}
                  placeholder="Enter full address"
                  rows="3"
                />
                {errors.address && <span className="error-message">{errors.address}</span>}
              </div>

              <div className="form-group">
                <label>Emergency Contact Name</label>
                <input
                  type="text"
                  value={formData.emergencyContact.name}
                  onChange={(e) => handleNestedInputChange('emergencyContact', 'name', e.target.value)}
                  placeholder="Enter emergency contact name"
                />
              </div>

              <div className="form-group">
                <label>Relationship</label>
                <input
                  type="text"
                  value={formData.emergencyContact.relationship}
                  onChange={(e) => handleNestedInputChange('emergencyContact', 'relationship', e.target.value)}
                  placeholder="e.g., Spouse, Parent, Sibling"
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact Phone</label>
                <input
                  type="tel"
                  value={formData.emergencyContact.phone}
                  onChange={(e) => handleNestedInputChange('emergencyContact', 'phone', e.target.value)}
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
                  value={formData.medicalInfo.bloodType}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'bloodType', e.target.value)}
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
                <label>Height</label>
                <input
                  type="text"
                  value={formData.medicalInfo.height}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'height', e.target.value)}
                  placeholder="e.g., 5ft 10in"
                />
              </div>

              <div className="form-group">
                <label>Weight</label>
                <input
                  type="text"
                  value={formData.medicalInfo.weight}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'weight', e.target.value)}
                  placeholder="e.g., 180 lbs"
                />
              </div>

              <div className="form-group full-width">
                <label>Allergies</label>
                <textarea
                  value={formData.medicalInfo.allergies}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'allergies', e.target.value)}
                  placeholder="List any known allergies (optional)"
                  rows="2"
                />
              </div>

              <div className="form-group full-width">
                <label>Medical Conditions</label>
                <textarea
                  value={formData.medicalInfo.conditions}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'conditions', e.target.value)}
                  placeholder="List any medical conditions (optional)"
                  rows="2"
                />
              </div>

              <div className="form-group full-width">
                <label>Current Medications</label>
                <textarea
                  value={formData.medicalInfo.medications}
                  onChange={(e) => handleNestedInputChange('medicalInfo', 'medications', e.target.value)}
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
                  value={formData.insurance.provider}
                  onChange={(e) => handleNestedInputChange('insurance', 'provider', e.target.value)}
                  placeholder="e.g., Blue Cross Blue Shield"
                />
              </div>

              <div className="form-group">
                <label>Policy Number</label>
                <input
                  type="text"
                  value={formData.insurance.policyNumber}
                  onChange={(e) => handleNestedInputChange('insurance', 'policyNumber', e.target.value)}
                  placeholder="Enter policy number"
                />
              </div>

              <div className="form-group">
                <label>Group Number</label>
                <input
                  type="text"
                  value={formData.insurance.groupNumber}
                  onChange={(e) => handleNestedInputChange('insurance', 'groupNumber', e.target.value)}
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
          {renderStepIndicator()}

          <div className="step-content-container">
            {renderStepContent()}
          </div>
        </div>

        <div className="modal-footer">
          <div className="step-actions">
            {currentStep > 1 && (
              <button
                className="btn btn-secondary"
                onClick={handlePrevious}
                disabled={isSubmitting}
              >
                Previous
              </button>
            )}

            {currentStep < totalSteps ? (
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
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner small"></div>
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

export default AddPatient;
