import React from 'react';
import './Input.css';

const Input = ({ 
  label, 
  id, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  error, 
  helperText, 
  required = false, 
  disabled = false,
  className = '',
  ...props 
}) => {
  const baseClass = 'input';
  const classes = [
    baseClass,
    error ? `${baseClass}-error` : '',
    disabled ? `${baseClass}-disabled` : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={`${baseClass}-group`}>
      {label && (
        <label htmlFor={id} className={`${baseClass}-label`}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={classes}
        {...props}
      />
      {helperText && !error && <div className={`${baseClass}-helper`}>{helperText}</div>}
      {error && <div className={`${baseClass}-error-message`}>{error}</div>}
    </div>
  );
};

export default Input;