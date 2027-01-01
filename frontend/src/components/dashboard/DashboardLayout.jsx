import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { getCurrentUser, logout } from '../../lib/authApi';
import DashboardIcon from './DashboardIcon';
import DashboardSidebar from './DashboardSidebar';
import '../../dashboard.css';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/documents': 'Documents',
  '/ai-chat': 'AI Chat',
  '/conversations': 'Conversations',
  '/workspaces': 'Workspaces',
  '/settings': 'Settings',
};

function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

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
          setLoadError(error.message);
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => { isCurrent = false; };
  }, [navigate]);

  const handleLogout = async () => {
    setIsSigningOut(true);
    setLoadError('');
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      setLoadError(error.message);
      setIsSigningOut(false);
    }
  };

  if (isLoading) {
    return (
      <main className="dashboard-gate">
        <div className="dashboard-gate-card">
          <span className="dashboard-gate-mark"><DashboardIcon name="documents" size={24} /></span>
          <p className="dashboard-kicker">AI KNOWLEDGE ASSISTANT</p>
          <h1>Opening your knowledge space</h1>
          <span className="dashboard-loading-line" aria-label="Loading" />
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="dashboard-gate">
        <div className="dashboard-gate-card">
          <span className="dashboard-gate-mark"><DashboardIcon name="shield" size={24} /></span>
          <p className="dashboard-kicker">ACCOUNT CONNECTION</p>
          <h1>We couldn't load your account</h1>
          <p className="dashboard-gate-copy">{loadError || 'Please try again in a moment.'}</p>
          <button type="button" className="dashboard-primary-button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </main>
    );
  }

  const pageTitle = pageTitles[location.pathname] ?? 'Dashboard';

  return (
    <div className="dashboard-shell">
      <DashboardSidebar
        user={user}
        collapsed={isCollapsed}
        mobileOpen={isMobileOpen}
        isSigningOut={isSigningOut}
        onToggleCollapse={() => setIsCollapsed((collapsed) => !collapsed)}
        onCloseMobile={() => setIsMobileOpen(false)}
        onLogout={handleLogout}
      />
      <div className="dashboard-main-column">
        <header className="dashboard-topbar">
          <button
            type="button"
            className="dashboard-mobile-menu"
            aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((open) => !open)}
          >
            <DashboardIcon name={isMobileOpen ? 'collapse' : 'menu'} size={21} />
          </button>
          <div className="dashboard-page-heading">
            <span>YOUR KNOWLEDGE SPACE</span>
            <h1>{pageTitle}</h1>
          </div>
          <div className="dashboard-topbar-note">
            <DashboardIcon name="shield" size={17} />
            <span>Private workspace</span>
          </div>
        </header>
        {loadError && <div className="dashboard-alert" role="alert">{loadError}</div>}
        <main className="dashboard-content"><Outlet context={{ user }} /></main>
      </div>
    </div>
  );
}

export default DashboardLayout;
