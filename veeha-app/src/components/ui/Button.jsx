import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  onClick, 
  type = 'button',
  className = '',
  as,
  to,
  ...props 
}) => {
  const baseClass = 'btn';
  const classes = [
    baseClass,
    `${baseClass}-${variant}`,
    `${baseClass}-${size}`,
    disabled ? `${baseClass}-disabled` : '',
    className
  ].filter(Boolean).join(' ');

  if (as === 'link' && to) {
    return (
      <Link
        to={to}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        {...props}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;