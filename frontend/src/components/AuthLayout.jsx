
import '../App.css';

function AuthLayout({ children, variant = 'login' }) {
  const isRegister = variant === 'register';

  const description = isRegister
    ? 'Bring your documents and knowledge together. Create your personal space to explore, understand and discover information.'
    : 'Your knowledge, organised and accessible. Ask questions, explore documents and find the information that matters.';

  const highlights = isRegister
    ? [
        'Organise your knowledge in one place',
        'Discover answers from your documents',
        'Your knowledge stays protected',
      ]
    : [
        'One place for all your documents',
        'Get answers from your knowledge base',
        'Keep your knowledge private and secure',
      ];

  return (
    <main className="login-page">

      {/* Left branding section */}
      <section className="login-brand">

        <div className="brand-logo">
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 3.5H17L24 10.5V25.5C24 26.6 23.1 27.5 22 27.5H7C5.9 27.5 5 26.6 5 25.5V5.5C5 4.4 5.9 3.5 7 3.5Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            <path
              d="M17 3.5V10.5H24"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            <path
              d="M10 16H14M10 20H14"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            <path
              d="M20 14L21 17L24 18L21 19L20 22L19 19L16 18L19 17L20 14Z"
              fill="#A9C9FF"
            />
          </svg>
        </div>

        <h1>AI Knowledge Assistant</h1>

        <p className="brand-description">
          {description}
        </p>

        <div className="brand-highlights">
          {highlights.map((highlight, index) => (
            <div key={index}>
              <span className="highlight-icon">
                0{index + 1}
              </span>

              <p>{highlight}</p>
            </div>
          ))}
        </div>

        <p className="brand-footer">
          {isRegister
            ? 'Start building your personal knowledge space.'
            : 'Your personal space for knowledge.'}
        </p>

      </section>

      {/* Right authentication section */}
      <section className="login-section">

        <div className="login-card">
          {children}
        </div>

        {/* Shared privacy footer */}
        <p className="login-security">
          Your documents and conversations deserve privacy.
        </p>

      </section>

    </main>
  );
}

export default AuthLayout;
