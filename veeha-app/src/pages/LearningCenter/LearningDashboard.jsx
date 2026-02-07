import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import AuthContext from '../../contexts/AuthContext';
import './LearningDashboard.css';
import { getLearningDashboardStats } from '../../services/learningService';

const LearningDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    progressPercentage: 0,
    certificationStatus: 'N/A'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getLearningDashboardStats(user?.role || 'customer');
        if (response.success) {
          setStats(response);
        }
      } catch (error) {
        console.error('Error fetching learning stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  const getLearningPath = () => {
    return user?.role === 'agent' ? '/learning/agent' : '/learning/customer';
  };

  const getLearningTitle = () => {
    return user?.role === 'agent' ? 'Certification Program' : 'Financial Literacy';
  };

  if (loading) {
    return (
      <div className="learning-dashboard">
        <div className="container">
          <div className="loading">Loading learning dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="learning-dashboard">
      <div className="container">
        <h1 className="page-title">Learning Center</h1>
        
        <div className="dashboard-stats">
          <Card className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <h3>Total Courses</h3>
              <p className="stat-value">{stats.totalCourses}</p>
            </div>
          </Card>
          
          <Card className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Completed Courses</h3>
              <p className="stat-value">{stats.completedCourses}</p>
            </div>
          </Card>
          
          <Card className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>Progress</h3>
              <p className="stat-value">{stats.progressPercentage}%</p>
            </div>
          </Card>
          
          {user?.role === 'agent' && (
            <Card className="stat-card">
              <div className="stat-icon">🎓</div>
              <div className="stat-info">
                <h3>Certification Status</h3>
                <p className={`stat-value ${stats.certificationStatus.toLowerCase().replace(' ', '-')}`}>
                  {stats.certificationStatus}
                </p>
              </div>
            </Card>
          )}
        </div>

        <div className="progress-section">
          <Card>
            <h2>Your Learning Progress</h2>
            <div className="progress-content">
              <ProgressBar 
                value={stats.progressPercentage} 
                max={100} 
                label={`Courses Completed: ${stats.completedCourses}/${stats.totalCourses}`} 
              />
            </div>
          </Card>
        </div>

        <div className="learning-path-section">
          <Card>
            <h2>{getLearningTitle()}</h2>
            <div className="path-content">
              <p className="path-description">
                {user?.role === 'agent' 
                  ? 'Complete the certification program to enhance your loan advisory skills and become a certified VEEHA partner.' 
                  : 'Improve your financial literacy with our curated learning modules designed to help you make better loan decisions.'}
              </p>
              <Link to={getLearningPath()} className="btn btn-primary btn-large">
                {user?.role === 'agent' ? 'Start Certification' : 'Begin Learning'}
              </Link>
            </div>
          </Card>
        </div>

        <div className="resources-section">
          <Card>
            <h2>Additional Resources</h2>
            <div className="resources-grid">
              <div className="resource-card">
                <div className="resource-icon">📖</div>
                <h3>Loan Guide</h3>
                <p>Comprehensive guide to understanding different types of loans</p>
              </div>
              <div className="resource-card">
                <div className="resource-icon">💡</div>
                <h3>Tips & Tricks</h3>
                <p>Expert tips to improve your loan eligibility</p>
              </div>
              <div className="resource-card">
                <div className="resource-icon">❓</div>
                <h3>FAQ</h3>
                <p>Answers to commonly asked questions about loans</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LearningDashboard;