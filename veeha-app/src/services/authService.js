// Mock Authentication Service

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock OTP storage (in a real app, this would be server-side)
let otpStore = {};

// Session management
export const isAuthenticated = () => {
  const storedUser = localStorage.getItem('veeha_user');
  return storedUser !== null;
};

export const getCurrentUser = () => {
  const storedUser = localStorage.getItem('veeha_user');
  return storedUser ? JSON.parse(storedUser) : null;
};

export const generateOTP = async (mobileNumber, role = 'customer') => {
  await delay(1000); // Simulate network delay
  
  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Store OTP temporarily (in a real app, this would be server-side)
  otpStore[mobileNumber] = {
    otp,
    role,
    expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes expiry
  };
  
  console.log(`Mock OTP for ${mobileNumber} (${role}): ${otp}`); // In demo mode, show OTP in console
  
  return { success: true, message: 'OTP sent successfully (Demo Mode)' };
};

export const verifyOTP = async (mobileNumber, otp) => {
  await delay(1000); // Simulate network delay
  
  const storedData = otpStore[mobileNumber];
  
  if (!storedData) {
    throw new Error('No OTP found for this mobile number');
  }
  
  if (storedData.expiresAt < Date.now()) {
    delete otpStore[mobileNumber]; // Clean up expired OTP
    throw new Error('OTP has expired');
  }
  
  if (storedData.otp !== otp) {
    throw new Error('Invalid OTP');
  }
  
  // Clean up used OTP
  delete otpStore[mobileNumber];
  
  // Return mock user data
  const user = {
    id: Date.now(),
    mobileNumber,
    role: storedData.role,
    name: `User${Date.now()}`,
    email: `user${Date.now()}@example.com`
  };
  
  return { success: true, user };
};

// Clear expired OTPs periodically (cleanup)
setInterval(() => {
  const now = Date.now();
  Object.keys(otpStore).forEach(key => {
    if (otpStore[key].expiresAt < now) {
      delete otpStore[key];
    }
  });
}, 60000); // Cleanup every minute