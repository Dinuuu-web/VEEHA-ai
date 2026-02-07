import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './LoanRecommendationPage.css';

const LoanRecommendationPage = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('personal');

  // Mock AI recommendation data
  const mockRecommendations = {
    personal: [
      {
        id: 1,
        bank: 'HDFC Bank',
        interestRate: 9.8,
        maxLoan: 2500000,
        tenure: 60,
        emi: 52000,
        processingFee: '2%',
        rating: 'Excellent',
        features: ['Quick Approval', 'Low Processing Fee', 'Flexible Tenure'],
        aiReasoning: 'Based on your excellent credit score and stable income, HDFC offers competitive rates.'
      },
      {
        id: 2,
        bank: 'SBI',
        interestRate: 10.2,
        maxLoan: 2200000,
        tenure: 72,
        emi: 45000,
        processingFee: '1.5%',
        rating: 'Good',
        features: ['Government Bank', 'Low Documentation', 'Flexible EMI'],
        aiReasoning: 'SBI provides reliable service with slightly higher rates but excellent customer support.'
      },
      {
        id: 3,
        bank: 'Axis Bank',
        interestRate: 10.5,
        maxLoan: 2000000,
        tenure: 60,
        emi: 42000,
        processingFee: '1.75%',
        rating: 'Good',
        features: ['Digital Process', 'Fast Disbursement', 'Part Payment Allowed'],
        aiReasoning: 'Axis Bank offers digital-friendly services perfect for tech-savvy customers.'
      }
    ],
    business: [
      {
        id: 4,
        bank: 'ICICI Bank',
        interestRate: 11.2,
        maxLoan: 5000000,
        tenure: 84,
        emi: 85000,
        processingFee: '2.5%',
        rating: 'Excellent',
        features: ['Business Account Required', 'Tax Benefits', 'Overdraft Facility'],
        aiReasoning: 'ICICI specializes in business loans with flexible repayment options.'
      },
      {
        id: 5,
        bank: 'Kotak Mahindra',
        interestRate: 11.5,
        maxLoan: 4500000,
        tenure: 72,
        emi: 80000,
        processingFee: '2%',
        rating: 'Good',
        features: ['Quick Processing', 'Minimal Documentation', 'Online Application'],
        aiReasoning: 'Kotak offers fast business loan approvals with digital-first approach.'
      }
    ]
  };

  useEffect(() => {
    // Simulate AI recommendation loading
    setTimeout(() => {
      setRecommendations(mockRecommendations.personal);
      setLoading(false);
    }, 1500);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setRecommendations(tab === 'personal' ? mockRecommendations.personal : mockRecommendations.business);
  };

  const renderRatingBadge = (rating) => {
    const colorMap = {
      'Excellent': 'var(--success)',
      'Good': 'var(--warning)',
      'Fair': 'var(--text-secondary)'
    };
    
    return (
      <span 
        className="rating-badge"
        style={{ 
          backgroundColor: `${colorMap[rating]}20`,
          color: colorMap[rating],
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600'
        }}
      >
        {rating}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="loan-recommendation-page">
        <div className="container">
          <div className="loading-section">
            <div className="loading-spinner"></div>
            <h2>AI is analyzing your financial profile...</h2>
            <p>Generating personalized loan recommendations</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="loan-recommendation-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">AI-Powered Loan Recommendations</h1>
          <p className="page-subtitle">Personalized suggestions based on your financial profile</p>
        </div>

        <Card className="recommendation-filters">
          <div className="tab-navigation">
            <button 
              className={`tab-button ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => handleTabChange('personal')}
            >
              Personal Loans
            </button>
            <button 
              className={`tab-button ${activeTab === 'business' ? 'active' : ''}`}
              onClick={() => handleTabChange('business')}
            >
              Business Loans
            </button>
          </div>
        </Card>

        <div className="recommendations-grid">
          {recommendations.map((loan) => (
            <Card key={loan.id} className="recommendation-card">
              <div className="bank-header">
                <div className="bank-info">
                  <h3 className="bank-name">{loan.bank}</h3>
                  {renderRatingBadge(loan.rating)}
                </div>
                <div className="interest-rate">
                  <span className="rate">{loan.interestRate}%</span>
                  <span className="label">Interest Rate</span>
                </div>
              </div>

              <div className="loan-details">
                <div className="detail-item">
                  <span className="label">Max Loan Amount</span>
                  <span className="value">₹{loan.maxLoan.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="label">EMI</span>
                  <span className="value">₹{loan.emi.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Tenure</span>
                  <span className="value">{loan.tenure} months</span>
                </div>
                <div className="detail-item">
                  <span className="label">Processing Fee</span>
                  <span className="value">{loan.processingFee}</span>
                </div>
              </div>

              <div className="features-section">
                <h4>Key Features</h4>
                <ul className="features-list">
                  {loan.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <span className="checkmark">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ai-reasoning">
                <h4>AI Analysis</h4>
                <p className="reasoning-text">{loan.aiReasoning}</p>
              </div>

              <div className="action-buttons">
                <Button variant="primary" size="large" className="compare-button">
                  Compare Options
                </Button>
                <Button variant="secondary" size="large" as="link" to="/apply-loan">
                  Apply Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Card className="ai-analysis-card">
          <h2>How Our AI Generates Recommendations</h2>
          <div className="analysis-grid">
            <div className="analysis-item">
              <div className="analysis-icon">📊</div>
              <h3>Credit Profile Analysis</h3>
              <p>We analyze your credit score and repayment history to determine eligibility.</p>
            </div>
            <div className="analysis-item">
              <div className="analysis-icon">💼</div>
              <h3>Income Assessment</h3>
              <p>Your income stability and debt-to-income ratio influence loan terms.</p>
            </div>
            <div className="analysis-item">
              <div className="analysis-icon">🏛️</div>
              <h3>Market Comparison</h3>
              <p>We compare current market rates to find the best deals for you.</p>
            </div>
            <div className="analysis-item">
              <div className="analysis-icon">🎯</div>
              <h3>Personalization</h3>
              <p>Recommendations are tailored to your specific financial situation.</p>
            </div>
          </div>
        </Card>

        <Card className="ready-to-apply">
          <div className="ready-content">
            <h2>Ready to Apply?</h2>
            <p>Choose your preferred loan option and complete your application in minutes</p>
            <div className="ready-actions">
              <Button variant="primary" size="large" as="link" to="/apply-loan">
                Apply for Loan
              </Button>
              <Button variant="outline" size="large" as="link" to="/emi-calculator">
                Calculate EMI
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoanRecommendationPage;