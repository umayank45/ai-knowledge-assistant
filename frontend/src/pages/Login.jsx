
import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    // Backend authentication will be integrated later.
    console.log('Login form submitted');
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
          Your knowledge, organised and accessible.
          Ask questions, explore documents and find
          the information that matters.
        </p>

        <div className="brand-highlights">
          <div>
            <span className="highlight-icon">01</span>
            <p>One place for all your documents</p>
          </div>

          <div>
            <span className="highlight-icon">02</span>
            <p>Get answers from your knowledge base</p>
          </div>

          <div>
            <span className="highlight-icon">03</span>
            <p>Keep your knowledge private and secure</p>
          </div>
        </div>

        <p className="brand-footer">
          Your personal space for knowledge.
        </p>

      </section>

      <section className="login-section">
        <div className="login-card">

          <div className="login-heading">
            <h2>Welcome</h2>
            <p>Sign in to access your knowledge assistant.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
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
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="login-button">
              Sign in
            </button>

          </form>

          <div className="signup-prompt">
            <p>
              Don't have an account?{' '}
              <Link to="/register">Create account</Link>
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

export default Login;
