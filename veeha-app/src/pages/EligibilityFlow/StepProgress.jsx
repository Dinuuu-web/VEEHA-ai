import React from 'react';
import './StepProgress.css';

const StepProgress = ({ currentStep }) => {
  const steps = [
    { number: 1, label: 'Personal' },
    { number: 2, label: 'Income' },
    { number: 3, label: 'Loan' },
    { number: 4, label: 'Result' },
    { number: 5, label: 'Apply' }
  ];

  return (
    <div className="step-progress">
      <div className="steps-container">
        {steps.map((step, index) => (
          <div key={step.number} className={`step ${currentStep === step.number ? 'active' : ''} ${currentStep > step.number ? 'completed' : ''}`}>
            <div className="step-circle">
              {currentStep > step.number ? (
                <span className="step-check">✓</span>
              ) : (
                <span className="step-number">{step.number}</span>
              )}
            </div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StepProgress;