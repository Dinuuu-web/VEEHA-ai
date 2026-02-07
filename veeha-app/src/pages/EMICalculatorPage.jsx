import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './EMICalculatorPage.css';
import { calculateEMI } from '../services/loanService';

const EMICalculatorPage = () => {
  const [formData, setFormData] = useState({
    loanAmount: 1000000,
    interestRate: 10.5,
    tenureYears: 15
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

    // Clear result when input changes
    setResult(null);
    setError('');
  };

  const calculate = async () => {
    setError('');
    
    // Validation
    if (!formData.loanAmount || !formData.interestRate || !formData.tenureYears) {
      setError('Please fill in all required fields');
      return;
    }

    const loanAmount = parseFloat(formData.loanAmount);
    const interestRate = parseFloat(formData.interestRate);
    const tenureYears = parseFloat(formData.tenureYears);

    if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(tenureYears)) {
      setError('Please enter valid numbers');
      return;
    }

    if (loanAmount <= 0 || interestRate <= 0 || tenureYears <= 0) {
      setError('Values must be greater than zero');
      return;
    }

    setLoading(true);
    try {
      const response = await calculateEMI(loanAmount, interestRate, tenureYears);
      if (response.success) {
        setResult(response.data);
      } else {
        setError('Calculation failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      loanAmount: 1000000,
      interestRate: 10.5,
      tenureYears: 15
    });
    setResult(null);
    setError('');
  };

  // Calculate initially
  React.useEffect(() => {
    calculate();
  }, []);

  return (
    <div className="emi-calculator-page">
      <div className="container">
        <h1 className="page-title">EMI Calculator</h1>
        
        <div className="calculator-layout">
          <Card className="calculator-form-card">
            <h2>Loan Details</h2>
            
            <div className="input-group">
              <label htmlFor="loanAmount">Loan Amount (₹)</label>
              <input
                type="range"
                id="loanAmount"
                name="loanAmount"
                min="100000"
                max="50000000"
                step="100000"
                value={formData.loanAmount}
                onChange={handleInputChange}
                className="slider"
              />
              <div className="slider-value">₹{parseInt(formData.loanAmount).toLocaleString()}</div>
            </div>
            
            <div className="input-group">
              <label htmlFor="interestRate">Interest Rate (%)</label>
              <input
                type="range"
                id="interestRate"
                name="interestRate"
                min="1"
                max="30"
                step="0.1"
                value={formData.interestRate}
                onChange={handleInputChange}
                className="slider"
              />
              <div className="slider-value">{formData.interestRate}%</div>
            </div>
            
            <div className="input-group">
              <label htmlFor="tenureYears">Loan Tenure (Years)</label>
              <input
                type="range"
                id="tenureYears"
                name="tenureYears"
                min="1"
                max="30"
                step="1"
                value={formData.tenureYears}
                onChange={handleInputChange}
                className="slider"
              />
              <div className="slider-value">{formData.tenureYears} years</div>
            </div>
            
            <div className="form-actions">
              <Button 
                variant="primary" 
                size="large"
                onClick={calculate}
                disabled={loading}
              >
                {loading ? 'Calculating...' : 'Calculate EMI'}
              </Button>
              
              <Button 
                variant="secondary" 
                size="large"
                onClick={resetForm}
                disabled={loading}
              >
                Reset
              </Button>
            </div>
          </Card>

          {result && (
            <Card className="results-card">
              <h2>EMI Calculation Results</h2>
              
              <div className="results-grid">
                <div className="result-item">
                  <h3>Monthly EMI</h3>
                  <p className="result-value">₹{result.emi.toLocaleString()}</p>
                </div>
                
                <div className="result-item">
                  <h3>Total Interest</h3>
                  <p className="result-value">₹{result.totalInterest.toLocaleString()}</p>
                </div>
                
                <div className="result-item">
                  <h3>Total Payable</h3>
                  <p className="result-value">₹{result.totalPayable.toLocaleString()}</p>
                </div>
                
                <div className="result-item">
                  <h3>Tenure</h3>
                  <p className="result-value">{result.tenureMonths} months</p>
                </div>
              </div>
              
              <div className="breakdown-section">
                <h3>Payment Breakdown</h3>
                <div className="breakdown-chart">
                  <div className="principal-section">
                    <div 
                      className="breakdown-bar principal-bar"
                      style={{ width: `${(result.principal / result.totalPayable) * 100}%` }}
                    >
                      <span className="bar-label">Principal: ₹{result.principal.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="interest-section">
                    <div 
                      className="breakdown-bar interest-bar"
                      style={{ width: `${(result.totalInterest / result.totalPayable) * 100}%` }}
                    >
                      <span className="bar-label">Interest: ₹{result.totalInterest.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="emi-table">
                <h3>Annual Payment Summary</h3>
                <table className="payment-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Principal Paid</th>
                      <th>Interest Paid</th>
                      <th>Total Paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...Array(Math.min(5, result.tenureYears))].map((_, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>₹{(result.principal / result.tenureYears).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td>₹{(result.totalInterest / result.tenureYears).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td>₹{(result.emi * 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                      </tr>
                    ))}
                    {result.tenureYears > 5 && (
                      <tr>
                        <td colSpan="4" className="more-row">...and {result.tenureYears - 5} more years</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
          
          {error && (
            <Card className="error-card">
              <div className="error-message">{error}</div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default EMICalculatorPage;