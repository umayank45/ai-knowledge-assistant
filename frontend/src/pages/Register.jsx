
import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (event) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!acceptedTerms) {
      setError('Please accept the terms and conditions.');
      return;
    }

    // Backend registration will be integrated later.
    console.log('Registration form submitted');
  };

  return (
    <main className="login-page">

      <section className="login-brand">

        <div className="brand-logo">
          <svg width="30" height="30" viewBox="0 0 30 30"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7 3.5H17L24 10.5V25.5C24 26.6 23.1 27.5 22 27.5H7C5.9 27.5 5 26.6 5 25.5V5.5C5 4.4 5.9 3.5 7 3.5Z"
              stroke="white" strokeWidth="1.8" strokeLinejoin="round"
            />
            <path
              d="M17 3.5V10.5H24"
              stroke="white" strokeWidth="1.8" strokeLinejoin="round"
            />
            <path
              d="M10 16H14M10 20H14"
              stroke="white" strokeWidth="1.8" strokeLinecap="round"
            />
            <path
              d="M20 14L21 17L24 18L21 19L20 22L19 19L16 18L19 17L20 14Z"
              fill="#A9C9FF"
            />
          </svg>
        </div>

        <h1>AI Knowledge Assistant</h1>

        <p className="brand-description">
          Bring your documents and knowledge together.
          Create your personal space to explore,
          understand and discover information.
        </p>

        <div className="brand-highlights">
          <div>
            <span className="highlight-icon">01</span>
            <p>Organise your knowledge in one place</p>
          </div>

          <div>
            <span className="highlight-icon">02</span>
            <p>Discover answers from your documents</p>
          </div>

          <div>
            <span className="highlight-icon">03</span>
            <p>Your knowledge stays protected</p>
          </div>
        </div>

        <p className="brand-footer">
          Start building your personal knowledge space.
        </p>

      </section>

      <section className="login-section">
        <div className="login-card">

          <div className="login-heading">
            <h2>Create account</h2>
            <p>Join us and organise your knowledge.</p>
          </div>

          <form onSubmit={handleRegister}>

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
            </div>

            <div className="form-group">
              <label htmlFor="registerEmail">Email address</label>
              <input
                id="registerEmail"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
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
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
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
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <label className="remember-option">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
              />
              I agree to the terms and conditions.
            </label>

            {error && (
              <p role="alert" className="register-error">
                {error}
              </p>
            )}

            <button type="submit" className="login-button">
              Create account
            </button>

          </form>

          <div className="signup-prompt">
            <p>
              Already have an account?{' '}
              <Link to="/login">Sign in</Link>
            </p>
          </div>

          <p className="login-security">
            Your documents and conversations deserve privacy.
          </p>

        </div>
      </section>

    </main>
  );
}

export default Register;
