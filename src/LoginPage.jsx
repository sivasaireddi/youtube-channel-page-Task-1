
import React, { useState } from 'react';

function LoginPage({ onSignupClick }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }

    console.log('Login Details:', {
      email,
      password,
      rememberMe,
    });

    alert('Login successful!');
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .login-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #667eea, #764ba2);
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .login-card {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          padding: 40px 35px;
          border-radius: 15px;
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
        }

        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .login-header h1 {
          font-size: 28px;
          color: #333333;
          margin-bottom: 10px;
        }

        .login-header p {
          font-size: 14px;
          color: #777777;
        }

        .form-group {
          margin-bottom: 22px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #333333;
        }

        .form-group input {
          width: 100%;
          padding: 13px;
          border: 1px solid #dddddd;
          border-radius: 7px;
          font-size: 14px;
          outline: none;
        }

        .form-group input:focus {
          border-color: #667eea;
        }

        .password-wrapper {
          position: relative;
        }

        .password-wrapper input {
          padding-right: 65px;
        }

        .toggle-password {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: none;
          color: #667eea;
          cursor: pointer;
          font-weight: 600;
        }

        .login-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          margin-bottom: 25px;
          gap: 10px;
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #555555;
        }

        .login-options a,
        .signup-link a {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
        }

        .login-button {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border: none;
          border-radius: 7px;
          color: #ffffff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
        }

        .login-button:hover {
          opacity: 0.9;
        }

        .signup-link {
          text-align: center;
          margin-top: 25px;
          font-size: 14px;
          color: #666666;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 30px 22px;
          }

          .login-header h1 {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">

          <div className="login-header">
            <h1>Welcome Back!</h1>
            <p>Please login to your account</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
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
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>

              <a href="/forgot-password">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-button">
              Login
            </button>

          </form>

          <div className="signup-link">
            <p>
              Don't have an account?
             <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    onSignupClick();
  }}
>
  Sign Up
</a>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default LoginPage;
