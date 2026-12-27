
import React, { useState } from 'react';

function Signup({ onLoginClick }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    console.log('Signup Details:', formData);
    alert('Registration successful!');
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .signup-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #667eea, #764ba2);
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .signup-card {
          width: 100%;
          max-width: 450px;
          background: #ffffff;
          padding: 35px;
          border-radius: 15px;
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
        }

        .signup-header {
          text-align: center;
          margin-bottom: 25px;
        }

        .signup-header h1 {
          font-size: 28px;
          color: #333333;
          margin-bottom: 10px;
        }

        .signup-header p {
          font-size: 14px;
          color: #777777;
        }

        .form-group {
          margin-bottom: 18px;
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
          transition: border-color 0.3s;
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

        .signup-button {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border: none;
          border-radius: 7px;
          color: #ffffff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 10px;
          transition: opacity 0.3s;
        }

        .signup-button:hover {
          opacity: 0.9;
        }

        .login-link {
          text-align: center;
          margin-top: 22px;
          font-size: 14px;
          color: #666666;
        }

        .login-link a {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
        }

        .login-link a:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .signup-card {
            padding: 25px 20px;
          }

          .signup-header h1 {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="signup-container">
        <div className="signup-card">

          <div className="signup-header">
            <h1>Create Account</h1>
            <p>Please fill in the details to register</p>
          </div>

          <form onSubmit={handleSignup}>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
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

            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>

            <button type="submit" className="signup-button">
              Create Account
            </button>

          </form>

          <div className="login-link">
            <p>
              Already have an account?
              <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    onLoginClick();
  }}
>
  Login
</a>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Signup;
