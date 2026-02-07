// Mock Learning Service

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data for learning modules
const customerLearningModules = [
  {
    id: 1,
    title: 'Understanding EMI & Interest',
    description: 'Learn how EMI works and the impact of interest rates on your loan.',
    duration: '15 mins',
    completed: false,
    content: `
      <h2>Understanding EMI & Interest</h2>
      <p>EMI stands for Equated Monthly Installment. It is the fixed amount payable every month to the bank or financial institution until the loan is fully paid.</p>
      
      <h3>How EMI is Calculated</h3>
      <p>The EMI is calculated using the formula:</p>
      <p><strong>EMI = [P x R x (1+R)^N] / [(1+R)^N – 1]</strong></p>
      <p>Where:
        <ul>
          <li>P = Principal loan amount</li>
          <li>R = Monthly interest rate</li>
          <li>N = Number of monthly installments</li>
        </ul>
      </p>
      
      <h3>Components of EMI</h3>
      <p>An EMI consists of two parts:
        <ul>
          <li>Principal: The portion of the EMI that goes toward repaying the original loan amount</li>
          <li>Interest: The cost of borrowing money from the lender</li>
        </ul>
      </p>
      
      <h3>Interest vs Principal</h3>
      <p>In the early years of your loan, a larger portion of your EMI goes toward paying interest. As you continue to make payments, more of your EMI goes toward reducing the principal.</p>
      
      <h3>Impact of Interest Rates</h3>
      <p>Even a small change in interest rates can significantly impact your monthly EMI and the total amount you pay over the life of the loan. A higher interest rate means higher EMIs and a higher total cost of borrowing.</p>
    `
  },
  {
    id: 2,
    title: 'How Loan Eligibility Works',
    description: 'Understand the factors that determine your loan eligibility.',
    duration: '20 mins',
    completed: false,
    content: `
      <h2>How Loan Eligibility Works</h2>
      <p>Loan eligibility is determined by lenders based on several factors that assess your ability to repay the loan.</p>
      
      <h3>Key Factors Affecting Eligibility</h3>
      <p>
        <ul>
          <li><strong>Income:</strong> Higher income generally increases eligibility</li>
          <li><strong>Credit Score:</strong> Good credit score improves chances of approval</li>
          <li><strong>Employment History:</strong> Stable employment increases eligibility</li>
          <li><strong>Existing Obligations:</strong> Existing loans affect eligibility</li>
          <li><strong>FOIR:</strong> Fixed Obligation to Income Ratio determines repayment capacity</li>
        </ul>
      </p>
      
      <h3>FOIR (Fixed Obligation to Income Ratio)</h3>
      <p>FOIR is calculated as:
        <p><strong>FOIR = (Monthly Fixed Obligations / Monthly Income) x 100</strong></p>
        <p>Generally, banks prefer FOIR below 50% for loan approval.</p>
      </p>
      
      <h3>Documents Required</h3>
      <p>Common documents for loan eligibility include:
        <ul>
          <li>Identity proof (Aadhaar, PAN)</li>
          <li>Address proof</li>
          <li>Income proof (salary slips, bank statements)</li>
          <li>Employment proof</li>
        </ul>
      </p>
      
      <h3>Improving Eligibility</h3>
      <p>
        <ul>
          <li>Reduce existing debts</li>
          <li>Improve credit score</li>
          <li>Stabilize employment</li>
          <li>Have co-applicant with good income</li>
        </ul>
      </p>
    `
  },
  {
    id: 3,
    title: 'Common Reasons for Loan Rejection',
    description: 'Learn about common reasons why loan applications get rejected.',
    duration: '12 mins',
    completed: false,
    content: `
      <h2>Common Reasons for Loan Rejection</h2>
      <p>Understanding common reasons for loan rejection can help you prepare a stronger application.</p>
      
      <h3>Top Reasons for Rejection</h3>
      <p>
        <ul>
          <li><strong>Low Credit Score:</strong> Credit scores below 650 are often rejected</li>
          <li><strong>Insufficient Income:</strong> Income doesn't meet minimum requirements</li>
          <li><strong>High Debt-to-Income Ratio:</strong> Existing debts are too high</li>
          <li><strong>Unstable Employment:</strong> Frequent job changes or short tenure</li>
          <li><strong>Incomplete Documentation:</strong> Missing or incorrect documents</li>
          <li><strong>Multiple Loan Applications:</strong> Applying to many lenders simultaneously</li>
        </ul>
      </p>
      
      <h3>How to Avoid Rejection</h3>
      <p>
        <ul>
          <li>Check and improve your credit score before applying</li>
          <li>Ensure stable employment history</li>
          <li>Keep debt-to-income ratio low</li>
          <li>Prepare all required documents in advance</li>
          <li>Apply only to suitable lenders</li>
          <li>Don't apply to multiple lenders at once</li>
        </ul>
      </p>
      
      <h3>Recovery After Rejection</h3>
      <p>If your loan is rejected:
        <ul>
          <li>Ask the lender for specific reasons</li>
          <li>Work on improving identified weaknesses</li>
          <li>Wait for 3-6 months before reapplying</li>
          <li>Consider getting a co-applicant</li>
        </ul>
      </p>
    `
  }
];

const agentCertificationModules = [
  {
    id: 1,
    title: 'Loan Documentation Basics',
    description: 'Essential documentation requirements for various loan types.',
    duration: '25 mins',
    completed: false,
    videoUrl: 'https://example.com/video1',
    pdfUrl: 'https://example.com/pdf1',
    quiz: [
      {
        question: 'What is the most important document for loan verification?',
        options: ['Aadhaar Card', 'Income Proof', 'Bank Statements', 'Property Papers'],
        correctAnswer: 1
      },
      {
        question: 'Which document verifies employment status?',
        options: ['PAN Card', 'Salary Slips', 'Electricity Bill', 'Passport'],
        correctAnswer: 1
      },
      {
        question: 'What does CIBIL stand for?',
        options: ['Credit Information Bureau India Limited', 'Central Information Bank India Limited', 'Credit Information Bank India Limited', 'None of the above'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 2,
    title: 'FOIR & Risk Assessment',
    description: 'Understanding FOIR calculations and risk assessment techniques.',
    duration: '30 mins',
    completed: false,
    videoUrl: 'https://example.com/video2',
    pdfUrl: 'https://example.com/pdf2',
    quiz: [
      {
        question: 'What does FOIR stand for?',
        options: ['Fixed Obligation to Income Ratio', 'Financial Obligation to Income Rate', 'Fixed Obligation Interest Rate', 'None of the above'],
        correctAnswer: 0
      },
      {
        question: 'What is a typical acceptable FOIR for most banks?',
        options: ['Above 70%', 'Below 50%', 'Between 60-70%', 'Any ratio is acceptable'],
        correctAnswer: 1
      },
      {
        question: 'How does a high FOIR affect loan eligibility?',
        options: ['Increases eligibility', 'Decreases eligibility', 'No effect', 'Depends on income'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'Ethical Loan Advisory',
    description: 'Best practices for ethical loan advisory and customer service.',
    duration: '20 mins',
    completed: false,
    videoUrl: 'https://example.com/video3',
    pdfUrl: 'https://example.com/pdf3',
    quiz: [
      {
        question: 'What should be the primary goal of a loan advisor?',
        options: ['Maximizing commission', 'Meeting targets', 'Customer satisfaction', 'All of the above'],
        correctAnswer: 2
      },
      {
        question: 'How should advisors handle conflicts of interest?',
        options: ['Hide the conflict', 'Disclose to customer', 'Ignore it', 'Decide based on commission'],
        correctAnswer: 1
      },
      {
        question: 'What is the importance of transparency in loan advisory?',
        options: ['Reduces customer trust', 'Increases complaints', 'Builds trust and long-term relationships', 'Not important'],
        correctAnswer: 2
      }
    ]
  }
];

/**
 * Get customer learning modules
 * @returns {Array} List of customer learning modules
 */
export const getCustomerLearningModules = async () => {
  await delay(500);
  const storedProgress = JSON.parse(localStorage.getItem('customer_learning_progress')) || {};
  
  return customerLearningModules.map(module => ({
    ...module,
    completed: storedProgress[module.id] || module.completed
  }));
};

/**
 * Get agent certification modules
 * @returns {Array} List of agent certification modules
 */
export const getAgentCertificationModules = async () => {
  await delay(500);
  const storedProgress = JSON.parse(localStorage.getItem('agent_certification_progress')) || {};
  
  return agentCertificationModules.map(module => ({
    ...module,
    completed: storedProgress[module.id] || module.completed
  }));
};

/**
 * Mark a learning module as completed
 * @param {number} moduleId - ID of the module
 * @param {string} userType - Type of user ('customer' or 'agent')
 */
export const markModuleCompleted = async (moduleId, userType) => {
  await delay(300);
  
  const key = userType === 'customer' ? 'customer_learning_progress' : 'agent_certification_progress';
  const progress = JSON.parse(localStorage.getItem(key)) || {};
  progress[moduleId] = true;
  localStorage.setItem(key, JSON.stringify(progress));
  
  return { success: true };
};

/**
 * Submit quiz answers
 * @param {number} moduleId - ID of the module containing the quiz
 * @param {Array} answers - Array of selected answer indices
 * @param {string} userType - Type of user ('customer' or 'agent')
 * @returns {Object} Quiz result
 */
export const submitQuiz = async (moduleId, answers, userType) => {
  await delay(1000);
  
  let modules;
  if (userType === 'agent') {
    modules = agentCertificationModules;
  } else {
    return { success: false, error: 'Quizzes are only available for agents' };
  }
  
  const module = modules.find(m => m.id === moduleId);
  if (!module || !module.quiz) {
    return { success: false, error: 'Module not found or no quiz available' };
  }
  
  let correctAnswers = 0;
  module.quiz.forEach((question, index) => {
    if (answers[index] === question.correctAnswer) {
      correctAnswers++;
    }
  });
  
  const score = (correctAnswers / module.quiz.length) * 100;
  const passed = score >= 70; // 70% threshold for passing
  
  return {
    success: true,
    score,
    total: module.quiz.length,
    correct: correctAnswers,
    passed
  };
};

/**
 * Get learning dashboard stats
 * @param {string} userType - Type of user ('customer' or 'agent')
 * @returns {Object} Learning dashboard statistics
 */
export const getLearningDashboardStats = async (userType) => {
  await delay(500);
  
  let modules;
  const key = userType === 'customer' ? 'customer_learning_progress' : 'agent_certification_progress';
  const progress = JSON.parse(localStorage.getItem(key)) || {};
  
  if (userType === 'customer') {
    modules = customerLearningModules;
  } else {
    modules = agentCertificationModules;
  }
  
  const totalModules = modules.length;
  const completedModules = modules.filter(module => progress[module.id]).length;
  const progressPercentage = Math.round((completedModules / totalModules) * 100);
  
  return {
    success: true,
    totalCourses: totalModules,
    completedCourses: completedModules,
    progressPercentage,
    certificationStatus: userType === 'agent' ? (completedModules === totalModules ? 'Certified' : 'In Progress') : 'N/A'
  };
};