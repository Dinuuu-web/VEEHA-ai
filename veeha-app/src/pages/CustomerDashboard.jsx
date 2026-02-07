import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './CustomerDashboard.css';

const CustomerDashboard = () => {
  const [userStats, setUserStats] = useState({
    eligibleAmount: 0,
    emiRange: '0 - 0',
    riskScore: 'N/A',
    commissionSavings: 0
  });

  const [applicationStatus, setApplicationStatus] = useState([
    { stage: 'Draft', completed: true, date: '2024-01-15' },
    { stage: 'Submitted', completed: false, date: null },
    { stage: 'Under Review', completed: false, date: null },
    { stage: 'Approved', completed: false, date: null }
  ]);

  const quickActions = [
    { title: 'Check Eligibility', icon: '🔍', path: '/eligibility' },
    { title: 'Apply Loan', icon: '📝', path: '/apply-loan' },
    { title: 'EMI Calculator', icon: '📊', path: '/emi-calculator' },
    { title: 'Loan Recommendation', icon: '💡', path: '/loan-recommendation' },
    { title: 'Learning Center', icon: '📚', path: '/learning-center' }
  ];

  // Mock data initialization
  useEffect(() => {
    // Simulate fetching user stats
    setTimeout(() => {
      setUserStats({
        eligibleAmount: 2500000,
        emiRange: '15,000 - 25,000',
        riskScore: 'Low',
        commissionSavings: 12500
      });
    }, 500);
  }, []);

  return (
    <div className="customer-dashboard">
      <div className="container">
        <h1 className="page-title">Customer Dashboard</h1>
        
        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-icon">₹</div>
            <div className="stat-info">
              <h3>Eligible Amount</h3>
              <p className="stat-value">₹{userStats.eligibleAmount.toLocaleString()}</p>
            </div>
          </Card>
          
          <Card className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-info">
              <h3>EMI Range</h3>
              <p className="stat-value">{userStats.emiRange}</p>
            </div>
          </Card>
          
          <Card className="stat-card">
            <div className="stat-icon">🛡</div>
            <div className="stat-info">
              <h3>Risk Score</h3>
              <p className={`stat-value ${userStats.riskScore.toLowerCase()}`}>
                {userStats.riskScore}
              </p>
            </div>
          </Card>
          
          <Card className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Commission Savings</h3>
              <p className="stat-value">₹{userStats.commissionSavings.toLocaleString()}</p>
            </div>
          </Card>
        </div>

        <div className="quick-actions-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <Link to={action.path} key={index} className="quick-action-card">
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
                <span className="action-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="application-status-section">
          <h2>Application Status</h2>
          <div className="application-timeline">
            {applicationStatus.map((stage, index) => (
              <div key={index} className={`timeline-item ${stage.completed ? 'completed' : ''}`}>
                <div className="timeline-marker">
                  <div className={`marker ${stage.completed ? 'completed' : 'pending'}`}>
                    {stage.completed ? '✓' : index + 1}
                  </div>
                </div>
                <div className="timeline-content">
                  <h4>{stage.stage}</h4>
                  {stage.date && <p className="date">{stage.date}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;