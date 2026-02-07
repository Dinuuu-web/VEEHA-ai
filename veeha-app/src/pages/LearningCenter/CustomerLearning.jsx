import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import './CustomerLearning.css';
import { getCustomerLearningModules, markModuleCompleted } from '../../services/learningService';

const CustomerLearning = () => {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await getCustomerLearningModules();
        setModules(response);
      } catch (err) {
        setError('Failed to load learning modules');
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  const handleModuleSelect = (module) => {
    setSelectedModule(module);
  };

  const handleMarkComplete = async () => {
    if (!selectedModule) return;

    try {
      await markModuleCompleted(selectedModule.id, 'customer');
      // Update local state to reflect completion
      setModules(prev => prev.map(mod => 
        mod.id === selectedModule.id ? { ...mod, completed: true } : mod
      ));
      setSelectedModule({ ...selectedModule, completed: true });
    } catch (err) {
      setError('Failed to mark module as complete');
    }
  };

  const handleBackToList = () => {
    setSelectedModule(null);
  };

  if (loading) {
    return (
      <div className="customer-learning">
        <div className="container">
          <div className="loading">Loading learning modules...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="customer-learning">
        <div className="container">
          <div className="error">{error}</div>
          <Button variant="primary" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="customer-learning">
      <div className="container">
        <h1 className="page-title">Financial Literacy Modules</h1>
        
        {!selectedModule ? (
          <div className="modules-list">
            <div className="modules-header">
              <h2>Your Learning Journey</h2>
              <p>Complete these modules to improve your financial literacy and loan decision-making skills.</p>
            </div>
            
            <div className="modules-grid">
              {modules.map((module) => (
                <Card key={module.id} className={`module-card ${module.completed ? 'completed' : ''}`}>
                  <div className="module-header">
                    <div className="module-icon">
                      {module.completed ? '✅' : '📚'}
                    </div>
                    <div className="module-meta">
                      <span className="module-duration">{module.duration}</span>
                      {module.completed && <span className="completed-badge">Completed</span>}
                    </div>
                  </div>
                  
                  <div className="module-content">
                    <h3>{module.title}</h3>
                    <p className="module-description">{module.description}</p>
                  </div>
                  
                  <div className="module-actions">
                    <Button 
                      variant={module.completed ? 'secondary' : 'primary'} 
                      onClick={() => handleModuleSelect(module)}
                    >
                      {module.completed ? 'View Again' : 'Start Learning'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="module-view">
            <div className="module-header">
              <Button variant="secondary" onClick={handleBackToList}>
                ← Back to Modules
              </Button>
              <div className="module-meta">
                <span className="module-duration">{selectedModule.duration}</span>
                {selectedModule.completed && <span className="completed-badge">Completed</span>}
              </div>
            </div>
            
            <Card className="module-content-card">
              <div className="module-content-area">
                <h2>{selectedModule.title}</h2>
                <div 
                  className="module-content-body"
                  dangerouslySetInnerHTML={{ __html: selectedModule.content }}
                />
              </div>
              
              <div className="module-actions">
                <Button 
                  variant={selectedModule.completed ? 'secondary' : 'primary'} 
                  onClick={handleMarkComplete}
                  disabled={selectedModule.completed}
                >
                  {selectedModule.completed ? 'Completed' : 'Mark as Complete'}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerLearning;