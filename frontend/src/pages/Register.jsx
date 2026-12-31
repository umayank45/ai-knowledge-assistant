
import { useState } from 'react';
import { Link } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import EyeIcon from '../components/EyeIcon';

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

  const isEmailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const passwordRules = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const passwordScore = passwordRules.filter(Boolean).length;

  const getPasswordStrength = () => {
    if (!password) return '';
    if (passwordScore <= 2) return 'Weak';
    if (passwordScore <= 4) return 'Medium';
    return 'Strong';
  };

  const passwordStrength = getPasswordStrength();

  const isPasswordStrong = passwordScore === 5;

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const isRegisterValid =
    fullName.trim().length >= 2 &&
    isEmailValid &&
    isPasswordStrong &&
    passwordsMatch &&
    acceptedTerms;

  const handleRegister = (event) => {
    event.preventDefault();

    if (!isRegisterValid) return;

    // Backend registration will be integrated later.
    console.log('Registration form submitted');
  };

  return (
    <AuthLayout variant="register">
      <div className="login-heading">
        <h2>Create account</h2>
        <p>Join us and organise your knowledge.</p>
      </div>

      <form onSubmit={handleRegister} noValidate>
        {/* Full name */}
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
            <p className="register-error">
              Please enter a valid full name.
            </p>
          )}
        </div>

        {/* Email */}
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
            <p className="register-error">
              Please enter a valid email address.
            </p>
          )}
        </div>

        {/* Password */}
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
              aria-label={
                showPassword ? 'Hide password' : 'Show password'
              }
              aria-pressed={showPassword}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>

          {isPasswordFocused && password.length > 0 && (
            <div className="password-strength" aria-live="polite">
              <div className="strength-header">
                <span>Password strength</span>

                <strong
                  className={`strength-${passwordStrength.toLowerCase()}`}
                >
                  {passwordStrength}
                </strong>
              </div>

              <div className="strength-bars">
                {passwordRules.map((rule, index) => (
                  <span
                    key={index}
                    className={
                      index < passwordScore
                        ? `strength-bar strength-${passwordStrength.toLowerCase()}`
                        : 'strength-bar'
                    }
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

        {/* Confirm password */}
        <div className="form-group">
          <label htmlFor="confirmPassword">
            Confirm password
          </label>

          <div className="password-wrapper">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
              aria-pressed={showConfirmPassword}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() =>
                setShowConfirmPassword((prev) => !prev)
              }
            >
              <EyeIcon visible={showConfirmPassword} />
            </button>
          </div>

          {confirmPassword.length > 0 && !passwordsMatch && (
            <p className="register-error">
              Passwords do not match.
            </p>
          )}
        </div>

        {/* Terms */}
        <div className="login-options">
          <label className="remember-option terms-option">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) =>
                setAcceptedTerms(event.target.checked)
              }
            />
            I agree to the terms and conditions.
          </label>
        </div>

        <button
          type="submit"
          className="login-button"
          disabled={!isRegisterValid}
        >
          Create account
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
