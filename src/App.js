import React, { useState } from 'react';
import './App.css';

const App = () => {
  // Step 1: Manage State with useState
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Track if fields have been interacted with to show validations at the right time
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

  // Step 2: Implement Input Validation
  const isValidEmail = (email) => {
    // Basic regex for email validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  
  const isEmailValid = isValidEmail(email);
  const isPasswordValid = password.length >= 8;
  const isConfirmPasswordValid = confirmPassword === password && confirmPassword.length > 0;

  // Step 3: Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched to display any hidden errors
    setEmailTouched(true);
    setPasswordTouched(true);
    setConfirmPasswordTouched(true);

    // Alert based on validation status
    if (isEmailValid && isPasswordValid && isConfirmPasswordValid) {
      alert("Form submitted successfully");
    } else {
      alert("Can't submit the form");
    }
  };

  return (
    <div className="form-container">
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit} className="signup-form">

        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailTouched(true);
            }}
            // Step 4: Provide Visual Feedback (border color)
            className={emailTouched ? (isEmailValid ? 'input-valid' : 'input-invalid') : ''}
            placeholder="Enter your email"
          />
          {/* Step 5: Display Error Messages */}
          {emailTouched && !isEmailValid && (
            <span className="error-text">Please enter a valid email address.</span>
          )}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordTouched(true);
            }}
            className={passwordTouched ? (isPasswordValid ? 'input-valid' : 'input-invalid') : ''}
            placeholder="Min 8 characters"
          />
          {passwordTouched && !isPasswordValid && (
            <span className="error-text">Password must be at least 8 characters.</span>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setConfirmPasswordTouched(true);
            }}
            className={confirmPasswordTouched ? (isConfirmPasswordValid ? 'input-valid' : 'input-invalid') : ''}
            placeholder="Confirm your password"
          />
          {confirmPasswordTouched && !isConfirmPasswordValid && (
            <span className="error-text">Passwords do not match.</span>
          )}
        </div>

        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
    </div>
  );
};

export default App;