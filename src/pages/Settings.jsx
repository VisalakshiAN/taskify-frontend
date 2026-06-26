import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const { user, setUser, theme, setTheme, notifs, setNotifs } = useApp();

  const [profile, setProfile] = useState({ ...user });
  const [pwd,     setPwd]     = useState({ current: '', next: '', confirm: '' });

  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const handleSaveProfile = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error('Name and email are required'); return;
    }
    setUser({ ...profile });          // ← updates context → Topbar updates instantly
    toast.success('Profile updated!');
  };

  const handleSavePassword = () => {
    if (!pwd.current)        { toast.error('Enter your current password'); return; }
    if (pwd.next.length < 6) { toast.error('New password must be at least 6 characters'); return; }
    if (pwd.next !== pwd.confirm) { toast.error('Passwords do not match'); return; }
    setPwd({ current: '', next: '', confirm: '' });
    toast.success('Password changed!');
  };

  const handleTheme = (t) => {
    setTheme(t);                      // ← updates context → useEffect applies data-theme
    toast.success(`Theme set to ${t}`);
  };

  const card = {
    background: 'var(--white)',
    border: '1px solid var(--slate-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px 32px',
    marginBottom: 20,
    boxShadow: 'var(--shadow-sm)',
  };

  const Toggle = ({ checked, onChange }) => (
    <div onClick={onChange} style={{
      width: 48, height: 26, borderRadius: 13, cursor: 'pointer', flexShrink: 0,
      background: checked ? 'var(--purple-500)' : 'var(--slate-200)',
      position: 'relative', transition: 'background .2s',
    }}>
      <div style={{
        position: 'absolute', top: 3, left: checked ? 25 : 3,
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        transition: 'left .2s', boxShadow: '0 1px 4px rgba(0,0,0,.25)',
      }} />
    </div>
  );

  const NotifRow = ({ label, sub, field }) => (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 20, padding: '16px 0', borderBottom: '1px solid var(--slate-100)',
    }}>
      <div>
        <div style={{ fontSize: '.9rem', fontWeight: 600, color: 'var(--slate-700)' }}>{label}</div>
        <div style={{ fontSize: '.78rem', color: 'var(--slate-400)', marginTop: 3 }}>{sub}</div>
      </div>
      <Toggle checked={notifs[field]} onChange={() => setNotifs(n => ({ ...n, [field]: !n[field] }))} />
    </div>
  );

  return (
    <div style={{ paddingBottom: 40 }}>

      {/* Profile */}
      <div style={card}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>Profile Information</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 24 }}>Changes reflect immediately in the top bar</p>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24,
          padding: '16px 20px', background: 'var(--purple-50)',
          borderRadius: 12, border: '1px solid var(--purple-100)',
        }}>
          <div className="user-avatar" style={{ width: 52, height: 52, fontSize: '1rem', flexShrink: 0 }}>
            {initials}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--slate-800)' }}>{user.name}</div>
            <div style={{ fontSize: '.8rem', color: 'var(--slate-500)', marginTop: 2 }}>{user.role}</div>
            <div style={{ fontSize: '.75rem', color: 'var(--slate-400)', marginTop: 1 }}>{user.email}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Full Name</label>
            <input className="form-input" value={profile.name}
              onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Role / Title</label>
            <input className="form-input" value={profile.role}
              onChange={e => setProfile(p => ({ ...p, role: e.target.value }))} />
          </div>
          <div className="form-group" style={{ margin: 0, gridColumn: '1 / -1' }}>
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" value={profile.email}
              onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
          </div>
        </div>

        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn-secondary" onClick={() => setProfile({ ...user })}>Discard</button>
          <button className="btn-primary"   onClick={handleSaveProfile}>Save Profile</button>
        </div>
      </div>

      {/* Password */}
      <div style={card}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>Change Password</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 24 }}>Minimum 6 characters</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Current Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={pwd.current} onChange={e => setPwd(p => ({ ...p, current: e.target.value }))} />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">New Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={pwd.next} onChange={e => setPwd(p => ({ ...p, next: e.target.value }))} />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Confirm Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} />
          </div>
        </div>

        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-primary" onClick={handleSavePassword}>Update Password</button>
        </div>
      </div>

      {/* Notifications */}
      <div style={card}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>Notification Preferences</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 8 }}>Choose what you want to be notified about</p>
        <NotifRow field="taskUpdates" label="Task Updates"      sub="Get notified when a task is edited or moved" />
        <NotifRow field="taskDue"     label="Due Date Alerts"   sub="Reminders before a task deadline" />
        <NotifRow field="completions" label="Completion Alerts" sub="When tasks are marked as completed" />
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-primary" onClick={() => toast.success('Notification preferences saved!')}>
            Save Preferences
          </button>
        </div>
      </div>

      {/* Appearance */}
      <div style={card}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>Appearance</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 20 }}>Theme changes apply instantly across the app</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {[
            { id: 'light',  label: 'Light',  desc: 'Clean white interface',
              icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--amber-600)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> },
            { id: 'dark',   label: 'Dark',   desc: 'Easy on the eyes',
              icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--purple-500)" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> },
            { id: 'system', label: 'System', desc: 'Follows OS preference',
              icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--blue-500)" strokeWidth="2" strokeLinecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> },
          ].map(t => (
            <button key={t.id} onClick={() => handleTheme(t.id)} style={{
              padding: '20px 16px', borderRadius: 12, cursor: 'pointer', textAlign: 'left',
              border: `2px solid ${theme === t.id ? 'var(--purple-500)' : 'var(--slate-200)'}`,
              background: theme === t.id ? 'var(--purple-50)' : 'var(--white)',
              fontFamily: 'inherit', transition: 'all .15s',
            }}>
              <div style={{ marginBottom: 10 }}>{t.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '.9rem', color: theme === t.id ? 'var(--purple-700)' : 'var(--slate-700)' }}>{t.label}</div>
              <div style={{ fontSize: '.76rem', color: 'var(--slate-400)', marginTop: 4 }}>{t.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div style={{ ...card, borderColor: '#fecaca', marginBottom: 0 }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--red-600)', marginBottom: 4 }}>Danger Zone</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 20 }}>These actions are permanent and cannot be undone</p>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', border: '1px solid #fecaca', borderRadius: 10, background: '#fff5f5',
        }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '.9rem', color: 'var(--slate-700)' }}>Clear All Tasks</div>
            <div style={{ fontSize: '.78rem', color: 'var(--slate-400)', marginTop: 2 }}>Permanently delete every task in the system</div>
          </div>
          <button className="btn-delete" onClick={() => toast.error('Action disabled in demo mode')}>
            Clear All Tasks
          </button>
        </div>
      </div>

    </div>
  );
}