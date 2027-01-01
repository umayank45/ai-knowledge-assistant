import { NavLink } from 'react-router-dom';
import DashboardIcon from './DashboardIcon';

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: 'dashboard', end: true },
  { label: 'Documents', to: '/documents', icon: 'documents' },
  { label: 'AI Chat', to: '/ai-chat', icon: 'chat' },
  { label: 'Conversations', to: '/conversations', icon: 'conversations' },
  { label: 'Workspaces', to: '/workspaces', icon: 'workspaces' },
  { label: 'Settings', to: '/settings', icon: 'settings' },
];

function initials(name = '') {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((part) => part[0].toUpperCase()).join('') || 'U';
}

function DashboardSidebar({ user, collapsed, mobileOpen, isSigningOut,
  onToggleCollapse, onCloseMobile, onLogout }) {
  return (
    <>
      {mobileOpen && (
        <button type="button" className="dashboard-sidebar-backdrop"
          aria-label="Close navigation" onClick={onCloseMobile} />
      )}
      <aside className={[
        'dashboard-sidebar',
        collapsed ? 'is-collapsed' : '',
        mobileOpen ? 'is-mobile-open' : '',
      ].filter(Boolean).join(' ')} aria-label="Main navigation">
        <div className="dashboard-brand">
          <span className="dashboard-brand-mark"><DashboardIcon name="documents" size={21} /></span>
          <span className="dashboard-brand-copy"><strong>AI Knowledge</strong><small>ASSISTANT</small></span>
          <button type="button" className="dashboard-collapse-button" onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            <DashboardIcon name={collapsed ? 'expand' : 'collapse'} size={17} />
          </button>
        </div>
        <div className="dashboard-nav-label">WORKSPACE</div>
        <nav className="dashboard-nav">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) => [
                'dashboard-nav-link',
                isActive ? 'is-active' : '',
              ].filter(Boolean).join(' ')}>
              <DashboardIcon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === 'AI Chat' && <small className="dashboard-nav-new">NEW</small>}
            </NavLink>
          ))}
        </nav>
        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-user">
            <span className="dashboard-avatar">{initials(user?.fullName)}</span>
            <span className="dashboard-user-copy">
              <strong title={user?.fullName}>{user?.fullName || 'Your account'}</strong>
              <small title={user?.email}>{user?.email}</small>
            </span>
          </div>
          <button type="button" className="dashboard-logout-button" onClick={onLogout}
            disabled={isSigningOut} title={collapsed ? 'Sign out' : undefined}>
            <DashboardIcon name="logout" size={18} />
            <span>{isSigningOut ? 'Signing out...' : 'Sign out'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default DashboardSidebar;
