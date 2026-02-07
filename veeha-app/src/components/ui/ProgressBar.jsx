import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ value, max = 100, label, className = '' }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className={`progress-container ${className}`}>
      {label && <div className="progress-label">{label}</div>}
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="progress-text">{value} / {max}</div>
    </div>
  );
};

export default ProgressBar;