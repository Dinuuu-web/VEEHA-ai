import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import './Step5RecommendationApply.css';

const Step5RecommendationApply = ({ formData }) => {
  // Calculate savings
  const brokerFee = formData.loanCapacity ? formData.loanCapacity * 0.01 : 0; // 1% of loan amount
  const veehaFee = formData.loanCapacity ? formData.loanCapacity * 0.005 : 0; // 0.5% of loan amount
  const savings = brokerFee - veehaFee;

  // Calculate safe EMI range
  const safeEMIMin = formData.eligibleEMI ? formData.eligibleEMI * 0.6 : 0;
  const safeEMIMax = formData.eligibleEMI ? formData.eligibleEMI * 0.8 : 0;

  return (
    <div className="step5-recommendation-apply">
      <Card>
        <h2>Recommendation & Apply</h2>
        <p className="step-description">Your personalized loan recommendation</p>
        
        <div className="recommendation-grid">
          <div className="recommendation-item">
            <h3>Recommended Loan Amount</h3>
            <p className="recommendation-value">₹{formData.loanCapacity?.toLocaleString() || '0'}</p>
            <p className="recommendation-note">Based on your eligibility assessment</p>
          </div>
          
          <div className="recommendation-item">
            <h3>Suggested Tenure</h3>
            <p className="recommendation-value">{formData.preferredTenure || '15'} Years</p>
            <p className="recommendation-note">Optimal tenure for your EMI</p>
          </div>
          
          <div className="recommendation-item">
            <h3>Safe EMI Range</h3>
            <p className="recommendation-value">
              ₹{safeEMIMin.toLocaleString()} - ₹{safeEMIMax.toLocaleString()}
            </p>
            <p className="recommendation-note">Monthly amount within your comfort zone</p>
          </div>
        </div>
        
        <div className="fee-comparison">
          <h3>Cost Comparison</h3>
          <div className="comparison-grid">
            <div className="comparison-item">
              <h4>Traditional Broker Fee</h4>
              <p className="fee-value">1%</p>
              <p className="fee-amount">₹{brokerFee.toLocaleString()}</p>
            </div>
            
            <div className="comparison-item">
              <h4>VEEHA Platform Fee</h4>
              <p className="fee-value">0.5%</p>
              <p className="fee-amount">₹{veehaFee.toLocaleString()}</p>
            </div>
            
            <div className="comparison-item savings">
              <h4>Your Savings</h4>
              <p className="fee-value">With VEEHA</p>
              <p className="fee-amount savings-amount">₹{savings.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div className="risk-advisory">
          <h3>Risk Advisory</h3>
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
          <Link to="/apply-loan" className="btn btn-primary btn-large">
            Apply Now
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Step5RecommendationApply;