import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../contexts/AuthContext';
import Logo from '../ui/Logo';
import './Header.css';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo-link">
            <Logo size="large" />
          </Link>
          
          <nav className="nav-menu">
            {user ? (
              <>
                <Link to={user.role === 'agent' ? '/agent-dashboard' : '/dashboard'} className="nav-link">
                  {user.role === 'agent' ? 'Agent Dashboard' : 'Dashboard'}
                </Link>
                <Link to="/emi-calculator" className="nav-link">
                  EMI Calculator
                </Link>
                <Link to="/loan-recommendation" className="nav-link">
                  Loan Recommendations
                </Link>
                <Link to="/learning-center" className="nav-link">
                  Learning Center
                </Link>
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/emi-calculator" className="nav-link">
                  EMI Calculator
                </Link>
                <Link to="/login" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;