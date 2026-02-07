import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import './AgentCertification.css';
import { getAgentCertificationModules, markModuleCompleted, submitQuiz } from '../../services/learningService';

const AgentCertification = () => {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await getAgentCertificationModules();
        setModules(response);
      } catch (err) {
        setError('Failed to load certification modules');
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  const handleModuleSelect = (module) => {
    setSelectedModule(module);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizResult(null);
  };

  const handleQuizAnswerChange = (questionIndex, answerIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const handleSubmitQuiz = async () => {
    if (!selectedModule || !selectedModule.quiz) return;

    const answers = [];
    for (let i = 0; i < selectedModule.quiz.length; i++) {
      answers.push(quizAnswers[i]);
    }

    try {
      const result = await submitQuiz(selectedModule.id, answers, 'agent');
      if (result.success) {
        setQuizResult(result);
        setQuizSubmitted(true);
        
        if (result.passed) {
          // Mark module as completed if quiz is passed
          await markModuleCompleted(selectedModule.id, 'agent');
          // Update local state
          setModules(prev => prev.map(mod => 
            mod.id === selectedModule.id ? { ...mod, completed: true } : mod
          ));
          setSelectedModule({ ...selectedModule, completed: true });
        }
      }
    } catch (err) {
      setError('Failed to submit quiz');
    }
  };

  const handleMarkComplete = async () => {
    if (!selectedModule) return;

    try {
      await markModuleCompleted(selectedModule.id, 'agent');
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
      <div className="agent-certification">
        <div className="container">
          <div className="loading">Loading certification modules...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="agent-certification">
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
    <div className="agent-certification">
      <div className="container">
        <h1 className="page-title">Agent Certification Program</h1>
        
        {!selectedModule ? (
          <div className="modules-list">
            <div className="modules-header">
              <h2>Certification Modules</h2>
              <p>Complete these modules to become a certified VEEHA loan advisor.</p>
            </div>
            
            <div className="modules-grid">
              {modules.map((module) => (
                <Card key={module.id} className={`module-card ${module.completed ? 'completed' : ''}`}>
                  <div className="module-header">
                    <div className="module-icon">
                      {module.completed ? '✅' : '🎓'}
                    </div>
                    <div className="module-meta">
                      <span className="module-duration">{module.duration}</span>
                      {module.completed && <span className="completed-badge">Certified</span>}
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
                      {module.completed ? 'View Certificate' : 'Start Module'}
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
                {selectedModule.completed && <span className="completed-badge">Certified</span>}
              </div>
            </div>
            
            <Card className="module-content-card">
              <div className="module-content-area">
                <h2>{selectedModule.title}</h2>
                
                {/* Video Placeholder */}
                <div className="video-section">
                  <h3>Video Content</h3>
                  <div className="video-placeholder">
                    <div className="video-icon">▶️</div>
                    <p>Training Video: {selectedModule.title}</p>
                    <p className="video-note">Video content would be embedded here in a production environment</p>
                  </div>
                </div>
                
                {/* PDF Placeholder */}
                <div className="pdf-section">
                  <h3>Study Material</h3>
                  <div className="pdf-placeholder">
                    <div className="pdf-icon">📄</div>
                    <p>PDF Study Guide: {selectedModule.title}</p>
                    <p className="pdf-note">PDF materials would be accessible here in a production environment</p>
                  </div>
                </div>
                
                {/* Quiz Section */}
                <div className="quiz-section">
                  <h3>Knowledge Check</h3>
                  
                  {selectedModule.quiz && selectedModule.quiz.map((question, qIndex) => (
                    <div key={qIndex} className="quiz-question">
                      <h4>Question {qIndex + 1}: {question.question}</h4>
                      <div className="quiz-options">
                        {question.options.map((option, oIndex) => (
                          <label key={oIndex} className="quiz-option">
                            <input
                              type="radio"
                              name={`question-${qIndex}`}
                              checked={quizAnswers[qIndex] === oIndex}
                              onChange={() => handleQuizAnswerChange(qIndex, oIndex)}
                              disabled={quizSubmitted}
                            />
                            <span className="option-text">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  {quizSubmitted && quizResult && (
                    <div className={`quiz-result ${quizResult.passed ? 'passed' : 'failed'}`}>
                      <h4>Quiz Result: {quizResult.passed ? 'Passed!' : 'Needs Improvement'}</h4>
                      <p>Score: {quizResult.score.toFixed(1)}% ({quizResult.correct}/{quizResult.total})</p>
                      {!quizResult.passed && (
                        <p>You need to score at least 70% to pass. Please review the material and try again.</p>
                      )}
                    </div>
                  )}
                  
                  {!quizSubmitted && selectedModule.quiz && (
                    <div className="quiz-actions">
                      <Button 
                        variant="primary" 
                        onClick={handleSubmitQuiz}
                        disabled={Object.keys(quizAnswers).length < selectedModule.quiz.length}
                      >
                        Submit Quiz
                      </Button>
                    </div>
                  )}
                  
                  {quizSubmitted && quizResult?.passed && (
                    <div className="certificate-preview">
                      <h3>Congratulations! You've earned your certification.</h3>
                      <div className="certificate-card">
                        <div className="certificate-content">
                          <h4>VEEHA Certified Loan Advisor</h4>
                          <p>This certifies that you have successfully completed the {selectedModule.title} module.</p>
                          <p>Date: {new Date().toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="module-actions">
                <Button 
                  variant={selectedModule.completed ? 'secondary' : 'primary'} 
                  onClick={handleMarkComplete}
                  disabled={selectedModule.completed}
                >
                  {selectedModule.completed ? 'Certified' : 'Mark as Complete'}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentCertification;