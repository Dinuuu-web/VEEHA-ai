// Mock Loan Calculation Services

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Calculate loan eligibility based on income and obligations
 * @param {number} monthlyIncome - Monthly income amount
 * @param {number} monthlyObligations - Monthly obligations amount
 * @param {string} loanType - Type of loan
 * @returns {Object} Eligibility result with calculated amounts and risk assessment
 */
export const calculateEligibility = async (monthlyIncome, monthlyObligations, loanType) => {
  await delay(1000); // Simulate processing time

  // Calculate FOIR (Fixed Obligation to Income Ratio) based on income brackets
  let foirPercentage;
  if (monthlyIncome < 50000) {
    foirPercentage = 0.60; // 60%
  } else if (monthlyIncome >= 50000 && monthlyIncome <= 100000) {
    foirPercentage = 0.65; // 65%
  } else {
    foirPercentage = 0.70; // 70%
  }

  // Calculate eligible EMI
  const eligibleEMI = (monthlyIncome * foirPercentage) - monthlyObligations;

  // Calculate loan amount (assuming EMI multiplier of 80)
  const loanAmount = eligibleEMI * 80;

  // Determine risk level based on FOIR
  let riskLevel;
  if (foirPercentage < 0.55) {
    riskLevel = 'High';
  } else if (foirPercentage >= 0.55 && foirPercentage <= 0.70) {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  return {
    success: true,
    data: {
      monthlyIncome,
      monthlyObligations,
      loanType,
      foirPercentage: foirPercentage * 100,
      eligibleEMI: Math.max(0, eligibleEMI),
      loanAmount: Math.max(0, loanAmount),
      riskLevel,
      suggestedTenure: 240 // 20 years in months
    }
  };
};

/**
 * Calculate EMI based on loan amount, interest rate, and tenure
 * @param {number} principal - Loan amount (principal)
 * @param {number} annualInterestRate - Annual interest rate (in percentage)
 * @param {number} tenureYears - Loan tenure in years
 * @returns {Object} EMI calculation result
 */
export const calculateEMI = async (principal, annualInterestRate, tenureYears) => {
  await delay(1000); // Simulate processing time

  // Convert annual interest rate to monthly
  const monthlyInterestRate = (annualInterestRate / 100) / 12;
  const tenureMonths = tenureYears * 12;

  // Calculate EMI using the formula:
  // EMI = [P x R x (1+R)^N] / [(1+R)^N – 1]
  // Where P = Principal, R = Monthly Interest Rate, N = Number of Months
  const emi = (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, tenureMonths)) / 
             (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1);

  // Calculate total interest and payable amount
  const totalPayable = emi * tenureMonths;
  const totalInterest = totalPayable - principal;

  return {
    success: true,
    data: {
      principal,
      annualInterestRate,
      tenureYears,
      tenureMonths,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable)
    }
  };
};

/**
 * Calculate savings from using VEEHA platform vs traditional brokers
 * @param {number} loanAmount - Loan amount
 * @returns {Object} Savings calculation
 */
export const calculateSavings = async (loanAmount) => {
  await delay(500); // Simulate processing time

  // Traditional broker fee: 1% of loan amount
  const brokerFee = loanAmount * 0.01;
  
  // VEEHA platform fee: 0.5% of loan amount
  const veehaFee = loanAmount * 0.005;
  
  // Savings by using VEEHA
  const savings = brokerFee - veehaFee;

  return {
    success: true,
    data: {
      loanAmount,
      brokerFee: Math.round(brokerFee),
      veehaFee: Math.round(veehaFee),
      savings: Math.round(savings)
    }
  };
};

/**
 * Generate loan recommendation based on eligibility
 * @param {Object} eligibilityResult - Result from calculateEligibility
 * @returns {Object} Loan recommendation
 */
export const generateLoanRecommendation = async (eligibilityResult) => {
  await delay(500); // Simulate processing time

  // Generate personalized recommendation based on eligibility
  const recommendation = {
    recommendedLoanAmount: Math.round(eligibilityResult.loanAmount * 0.9), // 90% of eligible amount
    suggestedTenure: eligibilityResult.suggestedTenure / 12, // Convert to years
    safeEMIRange: {
      min: Math.round(eligibilityResult.eligibleEMI * 0.6),
      max: Math.round(eligibilityResult.eligibleEMI * 0.8)
    },
    riskAdvisory: getRiskAdvisory(eligibilityResult.riskLevel, eligibilityResult.foirPercentage),
    loanTypeRecommendation: getLoanTypeRecommendation(eligibilityResult.loanType),
    eligibilityScore: getEligibilityScore(eligibilityResult.riskLevel)
  };

  return {
    success: true,
    data: recommendation
  };
};

// Helper function to get risk advisory based on risk level
const getRiskAdvisory = (riskLevel, foirPercentage) => {
  switch (riskLevel) {
    case 'Low':
      return `Your financial profile indicates a low risk level. Your FOIR of ${foirPercentage}% demonstrates strong repayment capacity.`;
    case 'Medium':
      return `Your financial profile indicates a medium risk level. Your FOIR of ${foirPercentage}% is acceptable but consider reducing obligations if possible.`;
    case 'High':
      return `Your financial profile indicates a high risk level. Your FOIR of ${foirPercentage}% suggests caution in taking on additional debt.`;
    default:
      return 'Risk assessment pending.';
  }
};

// Helper function to get loan type recommendation
const getLoanTypeRecommendation = (loanType) => {
  switch (loanType.toLowerCase()) {
    case 'home':
      return 'Based on your profile, home loan products with competitive rates are suitable for you.';
    case 'personal':
      return 'Based on your profile, personal loan products with flexible terms are suitable for you.';
    case 'business':
      return 'Based on your profile, business loan products with growth-focused features are suitable for you.';
    default:
      return 'Based on your profile, various loan products are suitable for you.';
  }
};

// Helper function to get eligibility score
const getEligibilityScore = (riskLevel) => {
  switch (riskLevel) {
    case 'Low':
      return 85;
    case 'Medium':
      return 65;
    case 'High':
      return 45;
    default:
      return 0;
  }
};