import React from 'react';
import './Logo.css';

const Logo = ({ size = 'normal', variant = 'horizontal' }) => {
  const sizeClasses = {
    small: 'logo-small',
    normal: 'logo-normal',
    large: 'logo-large'
  };

  const logoClass = `logo ${sizeClasses[size]} ${variant}`;

  return (
    <div className={logoClass}>
      <div className="logo-icon">
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main V shape with gradient effect */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7F5AF0" />
              <stop offset="100%" stopColor="#5A31F4" />
            </linearGradient>
          </defs>
          
          {/* Outer V shape - bold structure */}
          <path 
            d="M24 6L42 18L36 22L24 14L12 22L6 18L24 6Z" 
            fill="url(#logoGradient)" 
            stroke="url(#logoGradient)" 
            strokeWidth="1.5"
          />
          
          {/* Inner arrow element - representing growth/upward trend */}
          <path 
            d="M24 18L32 24L28 26L24 23L20 26L16 24L24 18Z" 
            fill="white"
            stroke="white"
            strokeWidth="0.5"
            opacity="0.9"
          />
          
          {/* Abstract data point circles */}
          <circle cx="15" cy="30" r="2" fill="white" opacity="0.7"/>
          <circle cx="24" cy="28" r="2" fill="white" opacity="0.85"/>
          <circle cx="33" cy="30" r="2" fill="white" opacity="0.7"/>
          
          {/* Connecting lines representing data flow */}
          <path 
            d="M15 30Q20 26 24 28Q28 26 33 30" 
            stroke="white" 
            strokeWidth="1.5" 
            fill="none" 
            opacity="0.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      
      {variant === 'horizontal' && (
        <div className="logo-text">
          <span className="logo-v">V</span>
          <span className="logo-e">E</span>
          <span className="logo-e">E</span>
          <span className="logo-h">H</span>
          <span className="logo-a">A</span>
          <span className="logo-dot">.</span>
          <span className="logo-ai">ai</span>
        </div>
      )}
    </div>
  );
};

export default Logo;