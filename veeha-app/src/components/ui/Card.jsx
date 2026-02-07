import React from 'react';
import './Card.css';

const Card = ({ 
  children, 
  title, 
  subtitle, 
  className = '', 
  variant = 'default',
  ...props 
}) => {
  const baseClass = 'card';
  const classes = [
    baseClass,
    `${baseClass}-${variant}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {(title || subtitle) && (
        <div className={`${baseClass}-header`}>
          {title && <h3 className={`${baseClass}-title`}>{title}</h3>}
          {subtitle && <p className={`${baseClass}-subtitle`}>{subtitle}</p>}
        </div>
      )}
      <div className={`${baseClass}-content`}>
        {children}
      </div>
    </div>
  );
};

export default Card;