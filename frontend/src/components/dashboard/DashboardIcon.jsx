const iconContent = {
  dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  documents: <><path d="M13 3.5H6.5A2.5 2.5 0 0 0 4 6v12a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 18V10.5Z" /><path d="M13 3.5v7h7M8 14h8M8 17h6" /></>,
  chat: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.8-4.5a7.5 7.5 0 1 1 14.2-4Z" /><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" /></>,
  conversations: <><path d="M8 17.5H5.5A2.5 2.5 0 0 1 3 15V6.5A2.5 2.5 0 0 1 5.5 4h10A2.5 2.5 0 0 1 18 6.5V8" /><path d="M8 8h7M8 11h5M10.5 20h8A2.5 2.5 0 0 0 21 17.5v-5a2.5 2.5 0 0 0-2.5-2.5h-8A2.5 2.5 0 0 0 8 12.5v5a2.5 2.5 0 0 0 2.5 2.5Z" /></>,
  workspaces: <><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h4l2 2h6A2.5 2.5 0 0 1 20.5 9.5v7A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5Z" /><path d="M3.8 9h16.4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15.1a1.7 1.7 0 0 0 .4 2.2l.1.1-2.4 2.4-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2h-3.4v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1-2.4-2.4.1-.1a1.7 1.7 0 0 0-1.2-2.9h-.2V11h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1 2.4-2.4.1.1a1.7 1.7 0 0 0 2.9-1.2v-.2h3.4v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1 2.4 2.4-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2v3.4h-.2a1.7 1.7 0 0 0-1.6.7Z" /></>,
  logout: <><path d="M10 4H5.5A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20H10" /><path d="m14 8 4 4-4 4M18 12H8" /></>,
  menu: <><path d="M4 6.5h16M4 12h16M4 17.5h16" /></>,
  collapse: <><path d="m14.5 5-7 7 7 7M20 5v14" /></>,
  expand: <><path d="m9.5 5 7 7-7 7M4 5v14" /></>,
  upload: <><path d="M12 15V4M8 8l4-4 4 4" /><path d="M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3" /></>,
  sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  activity: <><path d="M3 12h4l2.5-6 5 12 2.5-6h4" /></>,
  shield: <><path d="M12 3 19 6v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6Z" /><path d="m9 12 2 2 4-4" /></>,
};

function DashboardIcon({ name, size = 20, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" focusable="false">
      {iconContent[name] ?? iconContent.dashboard}
    </svg>
  );
}

export default DashboardIcon;
