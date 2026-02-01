import React, { useState } from 'react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>{isLogin ? "Sign in" : "Create your account"}</h2>
          <button className="register-toggle-btn" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register" : "Sign in"}
          </button>
        </div>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label>Email address</label>
            <input type="email" required />
          </div>

          {!isLogin && (
            <div className="input-group">
              <label>First name</label>
              <input type="text" required />
            </div>
          )}

          <div className="input-group">
            <label>Password</label>
            <input type="password" required />
          </div>

          <button type="submit" className="auth-main-btn">
            {isLogin ? "Sign in" : "Register"}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button className="google-btn">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" alt="google" width="18" />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Auth;