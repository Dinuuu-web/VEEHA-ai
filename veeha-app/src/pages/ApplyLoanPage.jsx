import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import './ApplyLoanPage.css';
import { calculateSavings } from '../services/loanService';

const ApplyLoanPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1 - Personal Details
    fullName: '',
    age: '',
    employmentType: '',
    
    // Step 2 - Income Details
    monthlyIncome: '',
    existingEMI: '',
    loanAmountRequired: '',
    
    // Step 3 - Summary
    referenceId: ''
  });
  
  const [applicationStatus, setApplicationStatus] = useState([
    { stage: 'Submitted', completed: true, date: 'Today' },
    { stage: 'Under Review', completed: false, date: 'Pending' },
    { stage: 'Approved', completed: false, date: 'Pending' }
  ]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'radio' ? (name === 'existingLoans' ? value === 'true' : value === 'true') : value)
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Generate mock reference ID
    const referenceId = 'VEEHA' + Math.floor(100000 + Math.random() * 900000);
    
    setFormData(prev => ({
      ...prev,
      referenceId
    }));
    
    // Move to success screen after a delay
    setTimeout(() => {
      setCurrentStep(4); // Success step
    }, 1500);
  };
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <h2>Personal Details</h2>
            <p className="step-description">Please provide your basic personal information</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter your age"
                  min="18"
                  max="70"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="employmentType">Employment Type</label>
                <select
                  id="employmentType"
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleInputChange}
                  className="input"
                  required
                >
                  <option value="">Select employment type</option>
                  <option value="salaried">Salaried</option>
                  <option value="self-employed">Self Employed</option>
                  <option value="business">Business Owner</option>
                  <option value="retired">Retired</option>
                  <option value="student">Student</option>
                </select>
              </div>
            </div>

            <div className="step-actions">
              <Button variant="primary" size="large" onClick={handleNext}>
                Continue to Income Details
              </Button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="step-content">
            <h2>Income Details</h2>
            <p className="step-description">Provide your income and financial information</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="monthlyIncome">Monthly Income (₹)</label>
                <input
                  type="number"
                  id="monthlyIncome"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter your monthly income"
                  min="0"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="existingEMI">Existing EMI (₹)</label>
                <input
                  type="number"
                  id="existingEMI"
                  name="existingEMI"
                  value={formData.existingEMI}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter existing monthly EMI"
                  min="0"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="loanAmountRequired">Loan Amount Required (₹)</label>
                <input
                  type="number"
                  id="loanAmountRequired"
                  name="loanAmountRequired"
                  value={formData.loanAmountRequired}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter required loan amount"
                  min="100000"
                  required
                />
              </div>
            </div>

            <div className="step-actions">
              <Button variant="secondary" size="large" onClick={handlePrev}>
                Back
              </Button>
              <Button variant="primary" size="large" onClick={handleNext}>
                Continue to Summary
              </Button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="step-content">
            <h2>Application Summary</h2>
            <p className="step-description">Review your application details before submission</p>
            
            <div className="summary-section">
              <h3>Personal Information</h3>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Name:</span>
                  <span className="value">{formData.fullName || 'Not provided'}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Age:</span>
                  <span className="value">{formData.age || 'Not provided'} years</span>
                </div>
                <div className="summary-item">
                  <span className="label">Employment:</span>
                  <span className="value">{formData.employmentType || 'Not provided'}</span>
                </div>
              </div>
            </div>
            
            <div className="summary-section">
              <h3>Financial Information</h3>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Monthly Income:</span>
                  <span className="value">₹{parseInt(formData.monthlyIncome) ? parseInt(formData.monthlyIncome).toLocaleString() : '0'}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Existing EMI:</span>
                  <span className="value">₹{parseInt(formData.existingEMI) ? parseInt(formData.existingEMI).toLocaleString() : '0'}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Loan Amount:</span>
                  <span className="value">₹{parseInt(formData.loanAmountRequired) ? parseInt(formData.loanAmountRequired).toLocaleString() : '0'}</span>
                </div>
              </div>
            </div>

            <div className="step-actions">
              <Button variant="secondary" size="large" onClick={handlePrev}>
                Back
              </Button>
              <Button variant="primary" size="large" onClick={handleSubmit}>
                Submit Application
              </Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="success-content">
            <div className="success-icon">✅</div>
            <h2>Application Submitted Successfully!</h2>
            <p className="success-description">Your loan application has been submitted successfully</p>
            
            <div className="reference-id">
              <p>Reference ID: <strong>{formData.referenceId}</strong></p>
            </div>
            
            <div className="success-actions">
              <Link to="/dashboard" className="btn btn-primary btn-large">
                Go to Dashboard
              </Link>
              <Link to="/emi-calculator" className="btn btn-outline btn-large">
                Calculate EMI
              </Link>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Personal Details';
      case 2: return 'Income Details';
      case 3: return 'Summary';
      case 4: return 'Application Submitted';
      default: return '';
    }
  };

  return (
    <div className="apply-loan-page">
      <div className="container">
        <h1 className="page-title">Apply for Loan</h1>
        
        <div className="progress-indicator">
          <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Personal</div>
          </div>
          <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Income</div>
          </div>
          <div className={`step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Summary</div>
          </div>
        </div>
        
        <Card className="application-card">
          <div className="step-header">
            <h2>{getStepTitle()}</h2>
            {currentStep !== 4 && (
              <div className="step-counter">
                Step {currentStep} of 3
              </div>
            )}
          </div>
          
          {renderStep()}
        </Card>
      </div>
    </div>
  );
};

export default ApplyLoanPage;