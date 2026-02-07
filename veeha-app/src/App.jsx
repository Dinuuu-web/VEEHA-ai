import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import CustomerDashboard from './pages/CustomerDashboard';
import AgentDashboard from './pages/AgentDashboard';
import EligibilityPage from './pages/EligibilityPage';
import EligibilityFlow from './pages/EligibilityFlow/EligibilityFlow';
import LoanRecommendationPage from './pages/LoanRecommendationPage';
import ApplyLoanPage from './pages/ApplyLoanPage';
import EMICalculatorPage from './pages/EMICalculatorPage';
import LearningDashboard from './pages/LearningCenter/LearningDashboard';
import CustomerLearning from './pages/LearningCenter/CustomerLearning';
import AgentCertification from './pages/LearningCenter/AgentCertification';
import LearningCenterPage from './pages/LearningCenterPage';
import ProtectedRoute from './components/layout/ProtectedRoute';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <CustomerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/agent-dashboard" element={
              <ProtectedRoute>
                <AgentDashboard />
              </ProtectedRoute>
            } />
            <Route path="/eligibility" element={
              <ProtectedRoute>
                <EligibilityFlow />
              </ProtectedRoute>
            } />
            <Route path="/eligibility-old" element={
              <ProtectedRoute>
                <EligibilityPage />
              </ProtectedRoute>
            } />
            <Route path="/loan-recommendation" element={
              <ProtectedRoute>
                <LoanRecommendationPage />
              </ProtectedRoute>
            } />
            <Route path="/apply-loan" element={
              <ProtectedRoute>
                <ApplyLoanPage />
              </ProtectedRoute>
            } />
            <Route path="/emi-calculator" element={
              <ProtectedRoute>
                <EMICalculatorPage />
              </ProtectedRoute>
            } />
            <Route path="/learning-center" element={<LearningCenterPage />} />
            <Route path="/learning/customer" element={
              <ProtectedRoute>
                <CustomerLearning />
              </ProtectedRoute>
            } />
            <Route path="/learning/agent" element={
              <ProtectedRoute>
                <AgentCertification />
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;