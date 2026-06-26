import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 8,
  border: '1px solid #e2e8f0', fontSize: '.875rem',
  fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
  transition: 'border .15s, box-shadow .15s', color: '#1e293b',
};
const focusOn  = e => { e.target.style.borderColor = '#8b5cf6'; e.target.style.boxShadow = '0 0 0 3px rgba(139,92,246,.15)'; };
const focusOff = e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; };

export default function Login() {
  const { login, register, error, loading } = useAuth();
  const [mode, setMode]       = useState('login'); // 'login' | 'register'
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' });
  const [localErr, setLocalErr] = useState('');

  const set = (field, val) => { setForm(f => ({ ...f, [field]: val })); setLocalErr(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalErr('');

    if (mode === 'register') {
      if (!form.name.trim())            return setLocalErr('Name is required');
      if (form.password.length < 6)     return setLocalErr('Password must be at least 6 characters');
      if (form.password !== form.confirm) return setLocalErr('Passwords do not match');
      await register(form.name.trim(), form.email, form.password);
    } else {
      await login(form.email, form.password);
    }
  };

  const switchMode = (m) => {
    setMode(m);
    setForm({ name: '', email: '', password: '', confirm: '' });
    setLocalErr('');
  };

  const displayError = localErr || error;

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 50%, #dbeafe 100%)',
      fontFamily: 'Inter, system-ui, sans-serif', padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1e293b', margin: 0 }}>
            Task<span style={{ color: '#7c3aed' }}>ify</span>
          </h1>
          <p style={{ color: '#64748b', fontSize: '.875rem', marginTop: 6 }}>
            {mode === 'login' ? 'Sign in to manage your tasks' : 'Create your account'}
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: '#fff', borderRadius: 16, padding: '36px 32px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0',
        }}>

          {/* Tab toggle */}
          <div style={{
            display: 'flex', background: '#f8fafc', borderRadius: 10,
            padding: 4, marginBottom: 28, border: '1px solid #e2e8f0',
          }}>
            {['login', 'register'].map(m => (
              <button key={m} type="button" onClick={() => switchMode(m)} style={{
                flex: 1, padding: '8px 0', borderRadius: 7, border: 'none',
                fontSize: '.85rem', fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer',
                transition: 'all .2s',
                background: mode === m ? '#fff' : 'transparent',
                color:      mode === m ? '#7c3aed' : '#94a3b8',
                boxShadow:  mode === m ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
              }}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>

            {/* Error */}
            {displayError && (
              <div style={{
                background: '#fee2e2', border: '1px solid #fecaca', color: '#dc2626',
                borderRadius: 8, padding: '10px 14px', fontSize: '.85rem',
                marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {displayError}
              </div>
            )}

            {/* Name — register only */}
            {mode === 'register' && (
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                  Full Name
                </label>
                <input
                  type="text" required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  style={inputStyle}
                  onFocus={focusOn} onBlur={focusOff}
                />
              </div>
            )}

            {/* Email */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Email Address
              </label>
              <input
                type="email" required
                placeholder="you@example.com"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                style={inputStyle}
                onFocus={focusOn} onBlur={focusOff}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: mode === 'register' ? 18 : 24 }}>
              <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPwd ? 'text' : 'password'} required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  style={{ ...inputStyle, padding: '11px 40px 11px 14px' }}
                  onFocus={focusOn} onBlur={focusOff}
                />
                <button type="button" onClick={() => setShowPwd(v => !v)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0,
                }}>
                  {showPwd
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            {/* Confirm Password — register only */}
            {mode === 'register' && (
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: '.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>
                  Confirm Password
                </label>
                <input
                  type={showPwd ? 'text' : 'password'} required
                  placeholder="••••••••"
                  value={form.confirm}
                  onChange={e => set('confirm', e.target.value)}
                  style={inputStyle}
                  onFocus={focusOn} onBlur={focusOff}
                />
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '12px', borderRadius: 8, border: 'none',
              background: loading ? '#a78bfa' : 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
              color: '#fff', fontSize: '.9rem', fontWeight: 700, fontFamily: 'inherit',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 14px rgba(124,58,237,0.4)',
              transition: 'all .15s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {loading
                ? <><div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', animation: 'spin .7s linear infinite' }} /> {mode === 'login' ? 'Signing in…' : 'Creating account…'}</>
                : mode === 'login' ? 'Sign In' : 'Create Account'
              }
            </button>

          </form>

          {/* Switch mode link */}
          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '.82rem', color: '#94a3b8' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              style={{ color: '#7c3aed', fontWeight: 600, cursor: 'pointer' }}
            >
              {mode === 'login' ? 'Register' : 'Sign In'}
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}