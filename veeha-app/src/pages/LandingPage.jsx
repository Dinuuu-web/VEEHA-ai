import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                India’s AI-Powered Smart <span className="highlight">Loan</span> Consultant
              </h1>
              <p className="hero-subtext">
                Check eligibility instantly. Compare banks. Apply smarter.
              </p>
              <div className="hero-features">
                <div className="feature-bullet">
                  <span className="bullet">✔</span>
                  <span>Smart Loan Matching</span>
                </div>
                <div className="feature-bullet">
                  <span className="bullet">✔</span>
                  <span>EMI Planning Tools</span>
                </div>
                <div className="feature-bullet">
                  <span className="bullet">✔</span>
                  <span>Agent Certification</span>
                </div>
                <div className="feature-bullet">
                  <span className="bullet">✔</span>
                  <span>AI Guidance 24/7</span>
                </div>
              </div>
              <div className="hero-ctas">
                <Link to="/login" className="btn btn-primary btn-large">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary btn-large">
                  For Agents
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="mock-screen">
                <div className="mock-content">
                  <h3>Dashboard Preview</h3>
                  <div className="mock-metrics">
                    <div className="mock-metric">
                      <span className="label">Eligible Amount</span>
                      <span className="value">₹25,00,000</span>
                    </div>
                    <div className="mock-metric">
                      <span className="label">EMI Range</span>
                      <span className="value">₹15,000 - ₹25,000</span>
                    </div>
                    <div className="mock-metric">
                      <span className="label">Risk Score</span>
                      <span className="value">Low</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Save Commission</h3>
              <p>Bypass traditional brokers and save fees with direct application</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered</h3>
              <p>Get instant eligibility assessment with advanced algorithms</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Process</h3>
              <p>Quick application and approval process with minimal paperwork</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to get started?</h2>
            <p>Join thousands of satisfied customers who got their loans faster</p>
            <Link to="/login" className="btn btn-primary btn-large">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;