import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import './Step4EligibilityResult.css';

const Step4EligibilityResult = ({ onNext, formData }) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low':
        return 'var(--success)';
      case 'Medium':
        return 'var(--warning)';
      case 'High':
        return 'var(--error)';
      default:
        return 'var(--text-secondary)';
    }
  };

  return (
    <div className="step4-eligibility-result">
      <Card>
        <h2>Eligibility Results</h2>
        <p className="step-description">Your loan eligibility assessment</p>
        
        <div className="results-grid">
          <div className="result-item">
            <h3>Eligible EMI</h3>
            <p className="result-value">₹{formData.eligibleEMI?.toLocaleString() || '0'}</p>
          </div>
          
          <div className="result-item">
            <h3>Maximum Loan Amount</h3>
            <p className="result-value">₹{formData.loanCapacity?.toLocaleString() || '0'}</p>
          </div>
          
          <div className="result-item">
            <h3>FOIR Percentage</h3>
            <p className="result-value">{formData.foirPercentage?.toFixed(2) || '0'}%</p>
          </div>
          
          <div className="result-item">
            <h3>Risk Category</h3>
            <p className="result-value" style={{ color: getRiskColor(formData.riskLevel) }}>
              {formData.riskLevel || 'N/A'}
            </p>
          </div>
        </div>
        
        <div className="risk-explanation">
          <h3>Risk Assessment</h3>
          <p>
            {formData.riskLevel === 'Low' 
              ? 'Your financial profile indicates a low risk level. You have strong repayment capacity.'
              : formData.riskLevel === 'Medium'
              ? 'Your financial profile indicates a medium risk level. Your FOIR is acceptable but consider reducing obligations if possible.'
              : formData.riskLevel === 'High'
              ? 'Your financial profile indicates a high risk level. Your FOIR suggests caution in taking on additional debt.'
              : 'Risk assessment pending.'}
          </p>
        </div>
        
        <div className="step-actions">
          <Button 
            variant="primary" 
            size="large" 
            onClick={onNext}
          >
            Continue to Recommendation
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Step4EligibilityResult;