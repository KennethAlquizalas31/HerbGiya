import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    onLogin();
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-form-wrapper">
          <h1 className="login-title">Welcome back!</h1>
          <p className="login-subtitle">Enter your Credentials to access your account</p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password
                <a href="#" className="forgot-password">forgot password</a>
              </label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="remember-me">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="remember">Remember for 30 days</label>
            </div>

            <button type="submit" className="login-button">Login</button>
          </form>
        </div>
      </div>

      <div className="login-right">
        <div className="login-brand">
          <h2 className="brand-title">Welcome to Herbgiya</h2>
          <div className="brand-logo">
            <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 20 L120 50 L140 30 L160 60 L180 40 L180 80 L160 90 L140 70 L120 100 L100 80 L80 100 L60 70 L40 90 L20 80 L20 40 L40 60 L60 30 L80 50 L100 20Z" 
                    fill="white" 
                    stroke="white" 
                    strokeWidth="3"/>
              <path d="M100 50 L105 65 L115 60 L110 75 L100 70 L90 75 L85 60 L95 65 L100 50Z" 
                    fill="white"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
