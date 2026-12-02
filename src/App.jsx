import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Servers from './pages/Servers.jsx';
import Monitoring from './pages/Monitoring.jsx';
import EventExplorer from './pages/EventExplorer.jsx';
import Security from './pages/Security.jsx';
import ActiveDirectory from './pages/ActiveDirectory.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/servers" element={<Servers />} />
        <Route path="/monitoring" element={<Monitoring />} />
        <Route path="/events" element={<EventExplorer />} />
        <Route path="/security" element={<Security />} />
        <Route path="/active-directory" element={<ActiveDirectory />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
