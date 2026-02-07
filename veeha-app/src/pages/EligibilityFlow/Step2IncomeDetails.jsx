import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import './Step2IncomeDetails.css';

const Step2IncomeDetails = ({ onBack, onNext, formData, setFormData }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.monthlyIncome) {
      newErrors.monthlyIncome = 'Monthly income is required';
    } else if (formData.monthlyIncome <= 0) {
      newErrors.monthlyIncome = 'Monthly income must be greater than 0';
    }

    if (!formData.monthlyObligations) {
      newErrors.monthlyObligations = 'Monthly obligations are required';
    } else if (formData.monthlyObligations < 0) {
      newErrors.monthlyObligations = 'Monthly obligations cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value ? parseFloat(value) : ''
    }));
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="step2-income-details">
      <Card>
        <h2>Income Details</h2>
        <p className="step-description">Please provide your income information</p>
        
        <div className="form-grid">
          <Input
            label="Monthly Income (₹)"
            id="monthlyIncome"
            name="monthlyIncome"
            type="number"
            value={formData.monthlyIncome}
            onChange={handleChange}
            error={errors.monthlyIncome}
            placeholder="Enter your monthly income"
            required
          />
          
          <Input
            label="Monthly Obligations (₹)"
            id="monthlyObligations"
            name="monthlyObligations"
            type="number"
            value={formData.monthlyObligations}
            onChange={handleChange}
            error={errors.monthlyObligations}
            placeholder="Enter your monthly EMIs and obligations"
            required
          />
          
          <Input
            label="Other Income (₹)"
            id="otherIncome"
            name="otherIncome"
            type="number"
            value={formData.otherIncome}
            onChange={handleChange}
            placeholder="Enter any other income sources (optional)"
          />
          
          {formData.employmentType === 'self-employed' && (
            <>
              <Input
                label="Annual Profit (₹)"
                id="annualProfit"
                name="annualProfit"
                type="number"
                value={formData.annualProfit}
                onChange={handleChange}
                placeholder="Enter your annual profit"
              />
              
              <Input
                label="Business Years"
                id="businessYears"
                name="businessYears"
                type="number"
                value={formData.businessYears}
                onChange={handleChange}
                placeholder="Years in business"
              />
            </>
          )}
        </div>
        
        <div className="step-actions">
          <Button variant="secondary" size="large" onClick={onBack}>
            Back
          </Button>
          <Button 
            variant="primary" 
            size="large" 
            onClick={handleNext}
            disabled={!formData.monthlyIncome || !formData.monthlyObligations}
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Step2IncomeDetails;