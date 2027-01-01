import { Link, useOutletContext } from 'react-router-dom';

import DashboardIcon from '../components/dashboard/DashboardIcon';

const featureDetails = {
  documents: {
    title: 'Documents', icon: 'documents', eyebrow: 'KNOWLEDGE LIBRARY',
    description: 'Keep your source material organised and ready to explore.',
    status: 'Document storage and upload APIs are not connected yet. Uploading or processing files is not available.',
    next: 'When document APIs are added, this space can show your files, processing state, and library controls.',
  },
  chat: {
    title: 'AI Chat', icon: 'chat', eyebrow: 'ASK YOUR KNOWLEDGE',
    description: 'Ask questions and get grounded answers from your own documents.',
    status: 'The AI chat and retrieval APIs are not connected yet. Questions are not sent or answered here.',
    next: 'When the chat service is available, you will be able to start a conversation from this page.',
  },
  conversations: {
    title: 'Conversations', icon: 'conversations', eyebrow: 'YOUR CHAT HISTORY',
    description: 'Return to previous questions and answers in one place.',
    status: 'Conversation history is not connected yet, so there are no real conversations to display.',
    next: 'This page will list conversations after the backend conversation API is implemented.',
  },
  workspaces: {
    title: 'Workspaces', icon: 'workspaces', eyebrow: 'ORGANISE YOUR KNOWLEDGE',
    description: 'Create focused spaces for different projects and topics.',
    status: 'Workspace management is not connected yet. No workspace records are available.',
    next: 'Workspace creation and switching can be added when workspace APIs are implemented.',
  },
  settings: {
    title: 'Settings', icon: 'settings', eyebrow: 'PREFERENCES',
    description: 'Manage your account and knowledge assistant preferences.',
    status: 'Settings APIs are not connected yet. Your account information is shown in the sidebar.',
    next: 'Account and application preferences can be managed here in a later iteration.',
  },
};

function DashboardPlaceholder({ feature }) {
  const { user } = useOutletContext();
  const details = featureDetails[feature];

  return (
    <div className="dashboard-placeholder">
      <div className="dashboard-placeholder-heading">
        <span className="dashboard-placeholder-icon"><DashboardIcon name={details.icon} size={24} /></span>
        <div>
          <p className="dashboard-kicker">{details.eyebrow}</p>
          <h2>{details.title}</h2>
          <p>{details.description}</p>
        </div>
      </div>
      <section className="dashboard-placeholder-card">
        <span className="dashboard-placeholder-status"><span className="dashboard-status-dot" />Coming later</span>
        <h3>This area is not connected yet</h3>
        <p>{details.status}</p>
        <p className="dashboard-placeholder-next">{details.next}</p>
        <Link className="dashboard-primary-button" to="/dashboard">Return to dashboard</Link>
      </section>
      <p className="dashboard-placeholder-account">Signed in as <strong>{user.email}</strong></p>
    </div>
  );
}

export default DashboardPlaceholder;
