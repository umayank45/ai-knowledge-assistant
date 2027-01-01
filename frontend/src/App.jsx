import { Navigate, Route, Routes } from 'react-router-dom';

import DashboardLayout from './components/dashboard/DashboardLayout';
import Dashboard from './pages/Dashboard';
import DashboardPlaceholder from './pages/DashboardPlaceholder';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/documents" element={<DashboardPlaceholder feature="documents" />} />
        <Route path="/ai-chat" element={<DashboardPlaceholder feature="chat" />} />
        <Route path="/conversations" element={<DashboardPlaceholder feature="conversations" />} />
        <Route path="/workspaces" element={<DashboardPlaceholder feature="workspaces" />} />
        <Route path="/settings" element={<DashboardPlaceholder feature="settings" />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
