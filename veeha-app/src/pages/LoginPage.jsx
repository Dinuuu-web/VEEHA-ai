import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../contexts/AuthContext';
import { generateOTP, verifyOTP, isAuthenticated } from '../services/authService';
import './LoginPage.css';

const LoginPage = () => {
  const [step, setStep] = useState(1); // 1: mobile, 2: OTP
  const [role, setRole] = useState('customer'); // customer or agent
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Check if user is already authenticated
  useEffect(() => {
    if (isAuthenticated() && user) {
      // Redirect to appropriate dashboard
      navigate(user.role === 'agent' ? '/agent-dashboard' : '/dashboard');
    }
  }, [user, navigate]);

  const handleMobileSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    // Validate mobile number
    if (!mobileNumber || mobileNumber.length !== 10 || isNaN(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    // Mock OTP generation - simulate sending OTP
    setLoading(true);
    setTimeout(() => {
      setMessage('OTP sent to your mobile number (Demo Mode)');
      setStep(2); // Move to OTP step
      setLoading(false);
      // Auto-focus first OTP input
      setTimeout(() => {
        const firstInput = document.getElementById('otp-input-0');
        if (firstInput) firstInput.focus();
      }, 100);
    }, 800);
  };

  const handleOtpChange = (index, value) => {
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-input-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter a complete 6-digit OTP');
      return;
    }

    // Verify OTP - only accept "123456"
    if (otpString !== '123456') {
      setError('Invalid OTP. Please enter 123456 for demo purposes.');
      return;
    }

    // Create user object
    const mockUser = {
      id: '1',
      name: 'Demo User',
      mobile: mobileNumber,
      role: role
    };

    // Login and persist session
    login(mockUser);
    setMessage('OTP Verified Successfully');
    setLoading(true);
    
    // Navigate after a short delay
    setTimeout(() => {
      navigate(role === 'agent' ? '/agent-dashboard' : '/dashboard');
      setLoading(false);
    }, 1500);
  };

  const handleResendOTP = async () => {
    setError('');
    setMessage('');

    if (!mobileNumber || mobileNumber.length !== 10 || isNaN(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      const response = await generateOTP(mobileNumber);
      setMessage(response.message);
      setOtp(['', '', '', '', '', '']); // Reset OTP inputs
      // Focus first input
      const firstInput = document.getElementById('otp-input-0');
      if (firstInput) firstInput.focus();
    } catch (err) {
      setError(err.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <h2 className="login-title">Welcome to VEEHA.ai</h2>
          <p className="login-subtitle">Sign in to your account</p>
          
          <div className="role-toggle">
            <button 
              type="button" 
              className={`role-btn ${role === 'customer' ? 'role-active' : ''}`}
              onClick={() => setRole('customer')}
            >
              Customer
            </button>
            <button 
              type="button" 
              className={`role-btn ${role === 'agent' ? 'role-active' : ''}`}
              onClick={() => setRole('agent')}
            >
              Agent
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}

          {step === 1 ? (
            <form onSubmit={handleMobileSubmit} className="login-form">
              <div className="input-group">
                <label htmlFor="mobile">Mobile Number</label>
                <input
                  type="tel"
                  id="mobile"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter your 10-digit mobile number"
                  maxLength="10"
                  required
                />
                <p className="demo-note">Demo: Enter any 10-digit number, then use OTP: 123456</p>
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Sending OTP...' : 'Continue'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="login-form">
              <div className="input-group">
                <label>Enter OTP sent to {mobileNumber}</label>
                <div className="otp-inputs">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      type="text"
                      inputMode="numeric"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="otp-input"
                      maxLength="1"
                      required
                    />
                  ))}
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100 mb-md" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button 
                type="button" 
                className="btn btn-link" 
                onClick={handleResendOTP}
                disabled={loading}
              >
                Resend OTP
              </button>
            </form>
          )}

          <div className="divider">
            <span>or continue with</span>
          </div>
          
          <div className="login-alternatives">
            <button type="button" className="btn btn-outline w-100 mb-md">
              <span className="google-icon">🔍</span>
              Sign in with Google
            </button>
            
            <button type="button" className="btn btn-outline w-100">
              <span className="email-icon">✉️</span>
              Sign in with Email
            </button>
          </div>
          
          <div className="login-footer">
            <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;