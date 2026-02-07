import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import './Step1PersonalDetails.css';

const Step1PersonalDetails = ({ onNext, formData, setFormData }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 21 || formData.age > 60) {
      newErrors.age = 'Age must be between 21 and 60';
    }

    if (!formData.employmentType) {
      newErrors.employmentType = 'Employment type is required';
    }

    if (!formData.city) {
      newErrors.city = 'City is required';
    }

    if (formData.existingLoans === null || formData.existingLoans === undefined) {
      newErrors.existingLoans = 'Please select an option';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'radio' ? (name === 'existingLoans' ? value === 'true' : value) : value)
    }));
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="step1-personal-details">
      <Card>
        <h2>Personal Details</h2>
        <p className="step-description">Please provide your personal information</p>
        
        <div className="form-grid">
          <Input
            label="Full Name"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
            placeholder="Enter your full name"
            required
          />
          
          <Input
            label="Age"
            id="age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            error={errors.age}
            placeholder="Enter your age"
            min="21"
            max="60"
            required
          />
          
          <div className="input-group">
            <label>Employment Type</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="employmentType"
                  value="salaried"
                  checked={formData.employmentType === 'salaried'}
                  onChange={handleChange}
                />
                <span>Salaried</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="employmentType"
                  value="self-employed"
                  checked={formData.employmentType === 'self-employed'}
                  onChange={handleChange}
                />
                <span>Self-Employed</span>
              </label>
            </div>
            {errors.employmentType && <div className="error-message">{errors.employmentType}</div>}
          </div>
          
          <Input
            label="City"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            error={errors.city}
            placeholder="Enter your city"
            required
          />
          
          <div className="input-group">
            <label>Do you have existing loans?</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="existingLoans"
                  value="true"
                  checked={formData.existingLoans === true}
                  onChange={handleChange}
                />
                <span>Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="existingLoans"
                  value="false"
                  checked={formData.existingLoans === false}
                  onChange={(e) => setFormData(prev => ({ ...prev, existingLoans: e.target.checked }))}
                />
                <span>No</span>
              </label>
            </div>
            {errors.existingLoans && <div className="error-message">{errors.existingLoans}</div>}
          </div>
        </div>
        
        <div className="step-actions">
          <Button 
            variant="primary" 
            size="large" 
            onClick={handleNext}
            disabled={!formData.fullName || !formData.age || !formData.employmentType || !formData.city || formData.existingLoans === null || formData.existingLoans === undefined}
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Step1PersonalDetails;