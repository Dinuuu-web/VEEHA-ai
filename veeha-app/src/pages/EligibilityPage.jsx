import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import './EligibilityPage.css';
import { calculateEligibility } from '../services/loanService';

const EligibilityPage = () => {
  const [formData, setFormData] = useState({
    monthlyIncome: '',
    monthlyObligations: '',
    loanType: 'personal'
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!formData.monthlyIncome || !formData.monthlyObligations) {
      setError('Please fill in all required fields');
      return;
    }

    const income = parseFloat(formData.monthlyIncome);
    const obligations = parseFloat(formData.monthlyObligations);

    if (isNaN(income) || isNaN(obligations)) {
      setError('Please enter valid numbers');
      return;
    }

    if (income <= obligations) {
      setError('Monthly obligations cannot be greater than or equal to monthly income');
      return;
    }

    setLoading(true);
    
    // Mock calculation using your formula
    setTimeout(() => {
      const eligibleEMI = (income * 0.6) - obligations;
      const eligibleLoan = eligibleEMI * 60; // 5 years tenure
      
      // Calculate risk score
      const emiPercentage = (eligibleEMI / income) * 100;
      let riskScore;
      if (emiPercentage < 40) {
        riskScore = 'Low';
      } else if (emiPercentage >= 40 && emiPercentage <= 60) {
        riskScore = 'Medium';
      } else {
        riskScore = 'High';
      }
      
      setResult({
        eligibleEMI: Math.round(eligibleEMI),
        eligibleLoan: Math.round(eligibleLoan),
        riskScore,
        explanation: 'Based on your income and obligations'
      });
      
      setLoading(false);
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      monthlyIncome: '',
      monthlyObligations: '',
      loanType: 'personal'
    });
    setResult(null);
    setError('');
  };

  return (
    <div className="eligibility-page">
      <div className="container">
        <h1 className="page-title">Loan Eligibility Calculator</h1>
        
        <div className="calculator-layout">
          <Card className="calculator-form-card">
            <form onSubmit={handleSubmit} className="eligibility-form">
              <h2>Enter Your Details</h2>
              
              <Input
                label="Monthly Income (₹)"
                id="monthlyIncome"
                type="number"
                placeholder="Enter your monthly income"
                value={formData.monthlyIncome}
                onChange={handleInputChange}
                name="monthlyIncome"
                required
              />
              
              <Input
                label="Monthly Obligations (₹)"
                id="monthlyObligations"
                type="number"
                placeholder="Enter your monthly obligations"
                value={formData.monthlyObligations}
                onChange={handleInputChange}
                name="monthlyObligations"
                required
              />
              
              <div className="input-group">
                <label htmlFor="loanType">Loan Type</label>
                <select
                  id="loanType"
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleInputChange}
                  className="input"
                >
                  <option value="personal">Personal Loan</option>
                  <option value="home">Home Loan</option>
                  <option value="business">Business Loan</option>
                  <option value="auto">Auto Loan</option>
                </select>
              </div>
              
              {error && <div className="error-message">{error}</div>}
              
              <div className="form-actions">
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="large"
                  disabled={loading}
                >
                  {loading ? 'Calculating...' : 'Check Eligibility'}
                </Button>
                
                <Button 
                  type="button" 
                  variant="secondary" 
                  size="large"
                  onClick={resetForm}
                  disabled={loading}
                >
                  Reset
                </Button>
              </div>
            </form>
          </Card>

          {result && (
            <Card className="results-card">
              <h2>Eligibility Results</h2>
              
              <div className="results-grid">
                <div className="result-item">
                  <h3>Eligible EMI</h3>
                  <p className="result-value">₹{result.eligibleEMI.toLocaleString()}</p>
                </div>
                
                <div className="result-item">
                  <h3>Eligible Loan Amount</h3>
                  <p className="result-value">₹{result.eligibleLoan.toLocaleString()}</p>
                </div>
                
                <div className="result-item">
                  <h3>Risk Score</h3>
                  <p className={`result-value risk-${result.riskScore.toLowerCase()}`}>
                    {result.riskScore}
                  </p>
                </div>
              </div>
              
              <div className="risk-advisory">
                <h3>Risk Advisory</h3>
                <p className="advisory-text">
                  {result.explanation}
                </p>
                <p className="risk-explanation">
                  {result.riskScore === 'Low' 
                    ? 'Low risk: EMI is less than 40% of income'
                    : result.riskScore === 'Medium'
                    ? 'Medium risk: EMI is between 40-60% of income'
                    : 'High risk: EMI is more than 60% of income'}
                </p>
              </div>
              
              <div className="next-steps">
                <h3>Next Steps</h3>
                <Link to="/loan-recommendation" className="btn btn-primary">
                  View Loan Recommendations
                </Link>
                <Link to="/apply-loan" className="btn btn-outline">
                  Apply for Loan
                </Link>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default EligibilityPage;