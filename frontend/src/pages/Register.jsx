import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import EyeIcon from '../components/EyeIcon';
import { registerAccount } from '../lib/authApi';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const passwordRules = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const passwordScore = passwordRules.filter(Boolean).length;
  const passwordStrength = !password
    ? ''
    : passwordScore <= 2
      ? 'Weak'
      : passwordScore <= 4
        ? 'Medium'
        : 'Strong';
  const isPasswordStrong = passwordScore === 5;
  const passwordsMatch = password.length > 0
    && confirmPassword.length > 0
    && password === confirmPassword;
  const isRegisterValid = fullName.trim().length >= 2
    && isEmailValid
    && isPasswordStrong
    && passwordsMatch
    && acceptedTerms;

  const handleRegister = async (event) => {
    event.preventDefault();
    if (!isRegisterValid || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await registerAccount({ fullName: fullName.trim(), email: email.trim(), password });
      navigate('/login', {
        replace: true,
        state: { notice: 'Your account was created. Sign in to continue.' },
      });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout variant="register">
      <div className="login-heading">
        <h2>Create account</h2>
        <p>Join us and organise your knowledge.</p>
      </div>

      {errorMessage && <p className="register-error" role="alert">{errorMessage}</p>}

      <form onSubmit={handleRegister} noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
            required
          />
          {fullName.length > 0 && fullName.trim().length < 2 && (
            <p className="register-error">Please enter a valid full name.</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="registerEmail">Email address</label>
          <input
            id="registerEmail"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => setEmailTouched(true)}
            autoComplete="email"
            required
          />
          {emailTouched && email.length > 0 && !isEmailValid && (
            <p className="register-error">Please enter a valid email address.</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="registerPassword">Password</label>
          <div className="password-wrapper">
            <input
              id="registerPassword"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setShowPassword((previous) => !previous)}
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>

          {isPasswordFocused && password.length > 0 && (
            <div className="password-strength" aria-live="polite">
              <div className="strength-header">
                <span>Password strength</span>
                <strong className={`strength-${passwordStrength.toLowerCase()}`}>
                  {passwordStrength}
                </strong>
              </div>
              <div className="strength-bars">
                {passwordRules.map((rule, index) => (
                  <span
                    key={index}
                    className={index < passwordScore
                      ? `strength-bar strength-${passwordStrength.toLowerCase()}`
                      : 'strength-bar'}
                  />
                ))}
              </div>
              <p className="password-requirements">
                Password must contain at least 8 characters,
                one uppercase letter, one lowercase letter,
                one number and one special character.
              </p>
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm password</label>
          <div className="password-wrapper">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showConfirmPassword
                ? 'Hide confirm password'
                : 'Show confirm password'}
              aria-pressed={showConfirmPassword}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setShowConfirmPassword((previous) => !previous)}
            >
              <EyeIcon visible={showConfirmPassword} />
            </button>
          </div>
          {confirmPassword.length > 0 && !passwordsMatch && (
            <p className="register-error">Passwords do not match.</p>
          )}
        </div>

        <div className="login-options">
          <label className="remember-option terms-option">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
            />
            I agree to the terms and conditions.
          </label>
        </div>

        <button
          type="submit"
          className="login-button"
          disabled={!isRegisterValid || isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <div className="signup-prompt">
        <p>
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Register;
