import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import './AgentDashboard.css';

const AgentDashboard = () => {
  const [agentStats, setAgentStats] = useState({
    totalApplications: 0,
    commissionEarned: 0,
    certificationStatus: 'In Progress',
    applicationsByStatus: {
      draft: 0,
      submitted: 0,
      underReview: 0,
      approved: 0,
      rejected: 0
    }
  });

  // Mock data initialization
  useEffect(() => {
    // Simulate fetching agent stats
    setTimeout(() => {
      setAgentStats({
        totalApplications: 42,
        commissionEarned: 125000,
        certificationStatus: 'Complete',
        applicationsByStatus: {
          draft: 5,
          submitted: 12,
          underReview: 8,
          approved: 15,
          rejected: 2
        }
      });
    }, 500);
  }, []);

  const statCards = [
    {
      title: 'Total Applications',
      value: agentStats.totalApplications,
      icon: '📋',
      color: '--primary-accent'
    },
    {
      title: 'Commission Earned',
      value: `₹${agentStats.commissionEarned.toLocaleString()}`,
      icon: '💰',
      color: '--success'
    },
    {
      title: 'Success Rate',
      value: `${Math.round((agentStats.applicationsByStatus.approved / agentStats.totalApplications) * 100)}%`,
      icon: '📈',
      color: '--info'
    },
    {
      title: 'Certification',
      value: agentStats.certificationStatus,
      icon: '🎓',
      color: '--warning'
    }
  ];

  const statusData = [
    { label: 'Draft', value: agentStats.applicationsByStatus.draft, color: '--gray-medium' },
    { label: 'Submitted', value: agentStats.applicationsByStatus.submitted, color: '--info' },
    { label: 'Under Review', value: agentStats.applicationsByStatus.underReview, color: '--warning' },
    { label: 'Approved', value: agentStats.applicationsByStatus.approved, color: '--success' },
    { label: 'Rejected', value: agentStats.applicationsByStatus.rejected, color: '--error' }
  ];

  return (
    <div className="agent-dashboard">
      <div className="container">
        <h1 className="page-title">Agent Dashboard</h1>
        
        <div className="stats-grid">
          {statCards.map((stat, index) => (
            <Card key={index} className="stat-card">
              <div className="stat-icon" style={{ color: `var(${stat.color})` }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.title}</h3>
                <p className="stat-value">{stat.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="dashboard-section">
          <Card title="Application Status Distribution" className="distribution-card">
            <div className="status-distribution">
              {statusData.map((status, index) => (
                <div key={index} className="status-item">
                  <div className="status-header">
                    <span className="status-label">{status.label}</span>
                    <span className="status-count">{status.value}</span>
                  </div>
                  <div className="status-progress" style={{ backgroundColor: `var(${status.color})` }}>
                    <div 
                      className="status-fill" 
                      style={{ 
                        width: `${(status.value / agentStats.totalApplications) * 100}%`,
                        backgroundColor: `var(${status.color})`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="dashboard-section">
          <Card title="Certification Progress" className="certification-card">
            <div className="certification-content">
              <div className="certification-info">
                <h3>Your Certification Status</h3>
                <p className={`certification-status ${agentStats.certificationStatus.toLowerCase()}`}>
                  {agentStats.certificationStatus}
                </p>
              </div>
              <div className="certification-progress">
                <ProgressBar 
                  value={agentStats.certificationStatus === 'Complete' ? 100 : 65} 
                  max={100} 
                  label="Completion Progress" 
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;