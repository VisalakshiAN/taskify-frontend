import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Sidebar   from './components/Sidebar';
import Topbar    from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Tasks     from './pages/Tasks';
import Reports   from './pages/Reports';
import Settings  from './pages/Settings';
import Support   from './pages/Support';
import Login     from './pages/Login';

const PAGE_TITLES = {
  dashboard:     { title: 'Dashboard',     sub: "Here's what's happening today" },
  tasks:         { title: 'My Tasks',      sub: 'Manage and track all your tasks' },
  reports:       { title: 'Reports',       sub: 'Analytics and progress overview' },
  settings:      { title: 'Settings',      sub: 'Manage your account and preferences' },
  support:       { title: 'Support',       sub: 'Get help and find answers' },
  notifications: { title: 'Notifications', sub: 'All your recent activity' },
};

export default function App() {
  const { currentUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab,   setActiveTab]   = useState('dashboard');

  // Show login if not authenticated
  if (!currentUser) return <Login />;

  const { title, sub } = PAGE_TITLES[activeTab] || PAGE_TITLES.dashboard;

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="main-content">
        <Topbar
          onMenuClick={() => setSidebarOpen(o => !o)}
          title={title}
          sub={sub}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <main className="page">
          {activeTab === 'dashboard'     && <Dashboard setActiveTab={setActiveTab} />}
          {activeTab === 'tasks'         && <Tasks />}
          {activeTab === 'reports'       && <Reports />}
          {activeTab === 'settings'      && <Settings />}
          {activeTab === 'support'       && <Support />}
          {activeTab === 'notifications' && (
            <div style={{ maxWidth: 600 }}>
              <div className="task-table-wrap">
                {[
                  { text: 'Role-Based Access Control task is due soon', time: '5 minutes ago', unread: true },
                  { text: 'Bug Fixing task was updated',                time: '1 hour ago',    unread: true },
                  { text: 'Database Schema Optimization completed',     time: '2 hours ago',   unread: false },
                ].map((n, i) => (
                  <div key={i} style={{
                    padding: '16px 20px', borderBottom: '1px solid var(--slate-100)',
                    display: 'flex', gap: 12, alignItems: 'flex-start',
                    background: n.unread ? 'var(--purple-50)' : '#fff',
                  }}>
                    <div style={{
                      width: 9, height: 9, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                      background: n.unread ? 'var(--purple-500)' : 'var(--slate-200)',
                    }} />
                    <div>
                      <div style={{ fontSize: '.875rem', color: 'var(--slate-800)', fontWeight: n.unread ? 600 : 400 }}>{n.text}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--slate-400)', marginTop: 3 }}>{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <Toaster position="top-right" toastOptions={{
        style: { fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.12)' },
        success: { iconTheme: { primary: '#8b5cf6', secondary: '#fff' } },
      }} />
    </div>
  );
}