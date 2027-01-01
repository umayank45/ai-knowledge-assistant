import { Link, useOutletContext } from 'react-router-dom';

import DashboardIcon from '../components/dashboard/DashboardIcon';

const overview = [
  { label: 'Total documents', icon: 'documents' },
  { label: 'Total conversations', icon: 'conversations' },
  { label: 'Workspaces', icon: 'workspaces' },
];

const quickActions = [
  {
    title: 'Upload document',
    description: 'Document uploads will be available when the document API is connected.',
    action: 'Open documents',
    to: '/documents',
    icon: 'upload',
  },
  {
    title: 'Ask AI',
    description: 'Ask questions about your knowledge once AI chat is connected.',
    action: 'Open AI chat',
    to: '/ai-chat',
    icon: 'sparkle',
  },
  {
    title: 'View documents',
    description: 'Your document library will appear here after setup.',
    action: 'View library',
    to: '/documents',
    icon: 'documents',
  },
];

const gettingStarted = [
  {
    number: '01',
    title: 'Add your first PDF',
    text: 'Upload support is not connected yet. The Documents area explains what will be available.',
    to: '/documents',
    icon: 'upload',
  },
  {
    number: '02',
    title: 'Ask questions about your documents',
    text: 'AI answers will be available after the chat and retrieval APIs are added.',
    to: '/ai-chat',
    icon: 'sparkle',
  },
  {
    number: '03',
    title: 'Explore your conversations',
    text: 'Conversation history will appear after that feature is connected.',
    to: '/conversations',
    icon: 'conversations',
  },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function Dashboard() {
  const { user } = useOutletContext();
  const firstName = user.fullName?.trim().split(/\s+/)[0] || 'there';

  return (
    <div className="dashboard-home">
      <section className="dashboard-welcome-panel">
        <div className="dashboard-welcome-copy">
          <p className="dashboard-kicker">YOUR PERSONAL KNOWLEDGE HUB</p>
          <h2>{greeting()}, {firstName}</h2>
          <p>Bring your documents and ideas together. Your private space is ready for the knowledge you choose to add.</p>
        </div>
        <div className="dashboard-welcome-art" aria-hidden="true">
          <span className="dashboard-welcome-art-card dashboard-art-back" />
          <span className="dashboard-welcome-art-card dashboard-art-middle" />
          <span className="dashboard-welcome-art-card dashboard-art-front"><DashboardIcon name="sparkle" size={30} /></span>
        </div>
      </section>

      <section className="dashboard-section" aria-labelledby="overview-title">
        <div className="dashboard-section-heading">
          <div><h2 id="overview-title">Overview</h2><p>A quick look at your knowledge space.</p></div>
        </div>
        <div className="dashboard-overview-grid">
          {overview.map((item) => (
            <article className="dashboard-overview-card" key={item.label}>
              <div className="dashboard-overview-card-top">
                <span className="dashboard-stat-icon"><DashboardIcon name={item.icon} size={19} /></span>
                <span className="dashboard-unavailable-pill">Awaiting data</span>
              </div>
              <p className="dashboard-stat-value">—</p>
              <h3>{item.label}</h3>
              <p className="dashboard-stat-note">Not available until this feature is connected.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-section" aria-labelledby="quick-actions-title">
        <div className="dashboard-section-heading">
          <div><h2 id="quick-actions-title">Quick actions</h2><p>Shortcuts to the areas you'll use most.</p></div>
        </div>
        <div className="dashboard-quick-grid">
          {quickActions.map((item) => (
            <Link className="dashboard-action-card" to={item.to} key={item.title}>
              <span className="dashboard-action-icon"><DashboardIcon name={item.icon} size={20} /></span>
              <span className="dashboard-action-title">{item.title}</span>
              <span className="dashboard-action-description">{item.description}</span>
              <span className="dashboard-action-link">{item.action}<DashboardIcon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <div className="dashboard-lower-grid">
        <section className="dashboard-panel" aria-labelledby="activity-title">
          <div className="dashboard-section-heading">
            <div><h2 id="activity-title">Recent activity</h2><p>Updates from your knowledge space.</p></div>
            <span className="dashboard-muted-label">RECENT</span>
          </div>
          <div className="dashboard-empty-state">
            <span className="dashboard-empty-icon"><DashboardIcon name="activity" size={22} /></span>
            <h3>No activity to show</h3>
            <p>Activity will appear here when documents and conversations are connected.</p>
          </div>
        </section>

        <section className="dashboard-panel" aria-labelledby="getting-started-title">
          <div className="dashboard-section-heading">
            <div><h2 id="getting-started-title">Getting started</h2><p>Your next steps for building a knowledge base.</p></div>
          </div>
          <div className="dashboard-start-list">
            {gettingStarted.map((item) => (
              <Link className="dashboard-start-item" to={item.to} key={item.number}>
                <span className="dashboard-start-number">{item.number}</span>
                <span className="dashboard-start-copy"><strong>{item.title}</strong><small>{item.text}</small></span>
                <DashboardIcon name={item.icon} size={17} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
