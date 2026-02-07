import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import StepProgress from './StepProgress';
import Step1PersonalDetails from './Step1PersonalDetails';
import Step2IncomeDetails from './Step2IncomeDetails';
import Step3LoanRequirements from './Step3LoanRequirements';
import Step4EligibilityResult from './Step4EligibilityResult';
import Step5RecommendationApply from './Step5RecommendationApply';
import './EligibilityFlow.css';

const EligibilityFlow = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    employmentType: '',
    city: '',
    existingLoans: null,
    monthlyIncome: '',
    monthlyObligations: '',
    otherIncome: '',
    annualProfit: '',
    businessYears: '',
    loanType: '',
    requiredLoanAmount: '',
    preferredTenure: 15,
    // Calculated values
    foirPercentage: 0,
    eligibleEMI: 0,
    loanCapacity: 0,
    riskLevel: ''
  });

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalDetails onNext={handleNext} formData={formData} setFormData={setFormData} />;
      case 2:
        return <Step2IncomeDetails onBack={handleBack} onNext={handleNext} formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3LoanRequirements onBack={handleBack} onNext={handleNext} formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4EligibilityResult onNext={handleNext} formData={formData} />;
      case 5:
        return <Step5RecommendationApply formData={formData} />;
      default:
        return <Step1PersonalDetails onNext={handleNext} formData={formData} setFormData={setFormData} />;
    }
  };

  return (
    <div className="eligibility-flow">
      <div className="container">
        <h1 className="page-title">Loan Eligibility Journey</h1>
        
        <Card className="flow-card">
          <StepProgress currentStep={currentStep} />
          {renderCurrentStep()}
        </Card>
      </div>
    </div>
  );
};

export default EligibilityFlow;