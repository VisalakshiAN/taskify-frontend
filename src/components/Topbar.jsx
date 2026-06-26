import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function Topbar({ onMenuClick, title, sub, activeTab, setActiveTab }) {
  const { user, initials } = useApp();
  const { logout } = useAuth();
  const [showNotifs,  setShowNotifs]  = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef   = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (notifRef.current   && !notifRef.current.contains(e.target)) setShowNotifs(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const notifications = [
    { id: 1, text: 'Role-Based Access Control task is due soon', time: '5m ago',  unread: true },
    { id: 2, text: 'Bug Fixing task was updated',                time: '1h ago',  unread: true },
    { id: 3, text: 'Database Schema Optimization completed',     time: '2h ago',  unread: false },
  ];
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="hamburger" onClick={onMenuClick} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <div className="topbar-left">
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
      </div>

      <div className="topbar-right">

        {/* Notification Bell */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            className="btn-icon"
            onClick={() => { setShowNotifs(v => !v); setShowProfile(false); }}
            style={{ position: 'relative' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 5, right: 5,
                width: 8, height: 8, borderRadius: '50%',
                background: 'var(--red-500)', border: '2px solid #fff',
              }} />
            )}
          </button>

          {showNotifs && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 10px)', right: 0,
              background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: 320,
              boxShadow: 'var(--shadow-xl)', border: '1px solid var(--slate-200)', zIndex: 999,
            }}>
              <div style={{
                padding: '14px 16px', borderBottom: '1px solid var(--slate-100)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--slate-800)' }}>Notifications</span>
                <span style={{
                  background: 'var(--purple-100)', color: 'var(--purple-700)',
                  fontSize: '.68rem', fontWeight: 700, padding: '2px 8px', borderRadius: 10,
                }}>{unreadCount} new</span>
              </div>
              {notifications.map(n => (
                <div key={n.id} style={{
                  padding: '12px 16px', borderBottom: '1px solid var(--slate-100)',
                  display: 'flex', gap: 10, cursor: 'pointer',
                  background: n.unread ? 'var(--purple-50)' : 'var(--white)',
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                    background: n.unread ? 'var(--purple-500)' : 'transparent',
                  }} />
                  <div>
                    <div style={{ fontSize: '.82rem', color: 'var(--slate-700)', marginBottom: 3 }}>{n.text}</div>
                    <div style={{ fontSize: '.72rem', color: 'var(--slate-400)' }}>{n.time}</div>
                  </div>
                </div>
              ))}
              <div
                style={{
                  padding: '12px 16px', textAlign: 'center', fontSize: '.82rem',
                  color: 'var(--purple-600)', cursor: 'pointer', fontWeight: 600,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--purple-50)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                onClick={() => { setActiveTab('notifications'); setShowNotifs(false); }}
              >
                View all notifications →
              </div>
            </div>
          )}
        </div>

        {/* User Pill */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <div
            className="user-pill"
            onClick={() => { setShowProfile(v => !v); setShowNotifs(false); }}
            style={{ cursor: 'pointer', userSelect: 'none' }}
          >
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{user.name}</div>
              <div className="user-role">{user.role}</div>
            </div>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--slate-400)"
              strokeWidth="2.5" strokeLinecap="round" style={{ marginLeft: 4 }}>
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>

          {showProfile && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 10px)', right: 0,
              background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: 220,
              boxShadow: 'var(--shadow-xl)', border: '1px solid var(--slate-200)', zIndex: 999, overflow: 'hidden',
            }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--slate-100)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="user-avatar" style={{ width: 36, height: 36, fontSize: '.8rem' }}>{initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.875rem', color: 'var(--slate-800)' }}>{user.name}</div>
                  <div style={{ fontSize: '.72rem', color: 'var(--slate-400)' }}>{user.role}</div>
                </div>
              </div>
              {[
                { label: 'Settings', tab: 'settings' },
                { label: 'Support',  tab: 'support'  },
              ].map(item => (
                <div key={item.label}
                  onClick={() => { setActiveTab(item.tab); setShowProfile(false); }}
                  style={{
                    padding: '11px 16px', fontSize: '.875rem', cursor: 'pointer',
                    color: 'var(--slate-700)', transition: 'background .15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--slate-50)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {item.label}
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--slate-100)' }}>
                <div
                  style={{
                    padding: '11px 16px', fontSize: '.875rem', cursor: 'pointer',
                    color: 'var(--red-500)', transition: 'background .15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--red-100)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  onClick={() => { logout(); }}
                >
                  Logout
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}