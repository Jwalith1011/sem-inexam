import React, { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (value) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    setEmailError(isValid ? '' : 'Invalid email address');
    return isValid;
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const isFormValid = () => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && password.length > 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      console.log('Form submitted:', { email, password });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: '#fff',
      padding: '30px',
      borderRadius: '8px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      width: '300px'
    }}>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
          style={{ width: '100%', padding: '10px' }}
        />
        {emailError && <div style={{ color: 'red', fontSize: '12px' }}>{emailError}</div>}
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
          style={{ width: '100%', padding: '10px' }}
        />
      </div>
      <button
        type="submit"
        disabled={!isFormValid()}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: isFormValid() ? '#007bff' : '#ccc',
          color: '#fff',
          border: 'none',
          cursor: isFormValid() ? 'pointer' : 'not-allowed'
        }}
      >
        Submit
      </button>
    </form>
  );
}

export default LoginForm;