
import { useState } from 'react';
import { Link } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import EyeIcon from '../components/EyeIcon';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const isEmailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const isPasswordValid = password.length > 0;

  const isLoginValid = isEmailValid && isPasswordValid;

  const handleLogin = (event) => {
    event.preventDefault();

    if (!isLoginValid) return;

    // Backend authentication will be integrated later.
    console.log('Login form submitted');
  };

  return (
    <AuthLayout variant="login">
      <div className="login-heading">
        <h2>Welcome</h2>
        <p>Sign in to access your knowledge assistant.</p>
      </div>

      <form onSubmit={handleLogin} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => setEmailTouched(true)}
            autoComplete="email"
            required
          />

          {emailTouched && email.length > 0 && !isEmailValid && (
            <p className="register-error">
              Please enter a valid email address.
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>

          <div className="password-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showPassword ? 'Hide password' : 'Show password'
              }
              aria-pressed={showPassword}
              onClick={() => setShowPassword(!showPassword)}
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>
        </div>

        <div className="login-options">
          <label className="remember-option">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) =>
                setRememberMe(event.target.checked)
              }
            />
            Remember me
          </label>

          <Link to="/forgot-password">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="login-button"
          disabled={!isLoginValid}
        >
          Sign in
        </button>
      </form>

      <div className="signup-prompt">
        <p>
          Don't have an account?{' '}
          <Link to="/register">Create account</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;
