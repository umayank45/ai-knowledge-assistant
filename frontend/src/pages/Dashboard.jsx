import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import { getCurrentUser, logout } from '../lib/authApi';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    getCurrentUser()
      .then((currentUser) => {
        if (isCurrent) setUser(currentUser);
      })
      .catch((error) => {
        if (!isCurrent) return;
        if (error.status === 401 || error.status === 403) {
          navigate('/login', {
            replace: true,
            state: { notice: 'Your session ended. Please sign in again.' },
          });
        } else {
          setErrorMessage(error.message);
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => { isCurrent = false; };
  }, [navigate]);

  const handleLogout = async () => {
    setIsSigningOut(true);
    setErrorMessage('');
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
      setIsSigningOut(false);
    }
  };

  return (
    <AuthLayout>
      <div className="login-heading">
        <h2>Your knowledge space</h2>
        <p>{isLoading ? 'Loading your account…' : user ? `Signed in as ${user.email}` : ''}</p>
      </div>
      {errorMessage && <p className="register-error" role="alert">{errorMessage}</p>}
      {!isLoading && user && <p className="dashboard-welcome">Welcome, {user.fullName}.</p>}
      <button
        type="button"
        className="login-button"
        onClick={handleLogout}
        disabled={isSigningOut}
      >
        {isSigningOut ? 'Signing out…' : 'Sign out'}
      </button>
    </AuthLayout>
  );
}

export default Dashboard;
