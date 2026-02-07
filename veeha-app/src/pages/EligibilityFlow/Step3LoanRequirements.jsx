import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import './Step3LoanRequirements.css';

const Step3LoanRequirements = ({ onBack, onNext, formData, setFormData }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.loanType) {
      newErrors.loanType = 'Loan type is required';
    }

    if (!formData.requiredLoanAmount) {
      newErrors.requiredLoanAmount = 'Required loan amount is required';
    } else if (formData.requiredLoanAmount <= 0) {
      newErrors.requiredLoanAmount = 'Loan amount must be greater than 0';
    }

    if (!formData.preferredTenure) {
      newErrors.preferredTenure = 'Preferred tenure is required';
    } else if (formData.preferredTenure <= 0) {
      newErrors.preferredTenure = 'Tenure must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'preferredTenure' ? parseInt(value) : value
    }));
  };

  const handleSliderChange = (e) => {
    const value = parseInt(e.target.value);
    setFormData(prev => ({
      ...prev,
      preferredTenure: value
    }));
  };

  const handleNext = () => {
    if (validate()) {
      // Calculate eligibility
      let foirPercentage;
      if (formData.monthlyIncome < 50000) {
        foirPercentage = 0.60; // 60%
      } else if (formData.monthlyIncome >= 50000 && formData.monthlyIncome <= 100000) {
        foirPercentage = 0.65; // 65%
      } else {
        foirPercentage = 0.70; // 70%
      }

      const eligibleEMI = (formData.monthlyIncome * foirPercentage) - formData.monthlyObligations;
      const loanCapacity = eligibleEMI * 80; // Assuming 80 multiplier

      // Determine risk level based on FOIR
      let riskLevel;
      if (foirPercentage < 0.55) {
        riskLevel = 'High';
      } else if (foirPercentage >= 0.55 && foirPercentage <= 0.70) {
        riskLevel = 'Medium';
      } else {
        riskLevel = 'Low';
      }

      // Update form data with calculated values
      setFormData(prev => ({
        ...prev,
        foirPercentage: foirPercentage * 100,
        eligibleEMI: Math.max(0, eligibleEMI),
        loanCapacity: Math.max(0, loanCapacity),
        riskLevel
      }));

      onNext();
    }
  };

  return (
    <div className="step3-loan-requirements">
      <Card>
        <h2>Loan Requirements</h2>
        <p className="step-description">Please specify your loan requirements</p>
        
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="loanType">Loan Type</label>
            <select
              id="loanType"
              name="loanType"
              value={formData.loanType}
              onChange={handleChange}
              className={`input ${errors.loanType ? 'input-error' : ''}`}
            >
              <option value="">Select Loan Type</option>
              <option value="home">Home Loan</option>
              <option value="business">Business Loan</option>
              <option value="personal">Personal Loan</option>
              <option value="auto">Auto Loan</option>
            </select>
            {errors.loanType && <div className="input-error-message">{errors.loanType}</div>}
          </div>
          
          <Input
            label="Required Loan Amount (₹)"
            id="requiredLoanAmount"
            name="requiredLoanAmount"
            type="number"
            value={formData.requiredLoanAmount}
            onChange={handleChange}
            error={errors.requiredLoanAmount}
            placeholder="Enter desired loan amount"
            required
          />
          
          <div className="input-group">
            <label htmlFor="preferredTenure">Preferred Tenure (Years)</label>
            <input
              type="range"
              id="preferredTenure"
              name="preferredTenure"
              min="1"
              max="30"
              value={formData.preferredTenure || 1}
              onChange={handleSliderChange}
              className="slider"
            />
            <div className="slider-value">{formData.preferredTenure || 1} years</div>
            {errors.preferredTenure && <div className="input-error-message">{errors.preferredTenure}</div>}
          </div>
        </div>
        
        <div className="step-actions">
          <Button variant="secondary" size="large" onClick={onBack}>
            Back
          </Button>
          <Button 
            variant="primary" 
            size="large" 
            onClick={handleNext}
            disabled={!formData.loanType || !formData.requiredLoanAmount || !formData.preferredTenure}
          >
            Calculate Eligibility
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Step3LoanRequirements;