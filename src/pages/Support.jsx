import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Support() {
  const [form, setForm] = useState({ subject: '', message: '', type: 'bug' });
  const [open, setOpen] = useState(null);

  const card = {
    background: '#fff',
    border: '1px solid var(--slate-200)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px 32px',
    marginBottom: 20,
    boxShadow: 'var(--shadow-sm)',
  };

  const faqs = [
    { q: 'How do I create a new task?',
      a: 'Click the "+ Add Task" button on the Dashboard or My Tasks page, fill in the title, description and status, then click Save.' },
    { q: 'Can I filter tasks by status?',
      a: 'Yes — use the status dropdown in the toolbar or the filter pills below it to show only Pending, In Progress, or Completed tasks.' },
    { q: 'How do I edit or delete a task?',
      a: 'Each task row has Edit and Delete buttons on the right. Edit opens the task form pre-filled; Delete asks for confirmation before removing.' },
    { q: 'Where can I see task analytics?',
      a: 'Go to Reports in the left sidebar for charts showing task distribution, completion rates, and monthly progress.' },
    { q: 'How do I change my profile details?',
      a: 'Open Settings from the sidebar or the profile menu in the top-right corner. Update your details and click Save Profile.' },
  ];

  const handleSubmit = () => {
    if (!form.subject.trim() || !form.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success("Message sent! We'll reply within 24 hours.");
    setForm({ subject: '', message: '', type: 'bug' });
  };

  const quickLinks = [
    {
      label: 'Documentation',
      sub: 'Guides & references',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--purple-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
      ),
    },
    {
      label: 'Live Chat',
      sub: 'Mon–Fri, 9am–6pm',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--purple-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
    },
    {
      label: 'Email Us',
      sub: 'support@taskify.com',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--purple-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: '100%', padding: '0 0 40px' }}>

      {/* ── Quick Links ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 20 }}>
        {quickLinks.map(c => (
          <div key={c.label} style={{
            ...card, marginBottom: 0, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 16,
            transition: 'box-shadow .15s, transform .15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 12, flexShrink: 0,
              background: 'var(--purple-50)', border: '1px solid var(--purple-100)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {c.icon}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '.9rem', color: 'var(--slate-800)' }}>{c.label}</div>
              <div style={{ fontSize: '.78rem', color: 'var(--slate-400)', marginTop: 3 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── FAQ ── */}
      <div style={card}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>
          Frequently Asked Questions
        </h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 20 }}>
          Quick answers to common questions
        </p>

        {faqs.map((faq, i) => (
          <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--slate-100)' : 'none' }}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: '100%', textAlign: 'left', padding: '15px 0',
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
              }}
            >
              <span style={{ fontWeight: 600, fontSize: '.9rem', color: 'var(--slate-700)' }}>{faq.q}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--purple-400)"
                strokeWidth="2.5" strokeLinecap="round"
                style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {open === i && (
              <div style={{
                fontSize: '.875rem', color: 'var(--slate-500)', paddingBottom: 16,
                lineHeight: 1.7, paddingRight: 32,
              }}>
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Contact Form ── */}
      <div style={{ ...card, marginBottom: 0 }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-800)', marginBottom: 4 }}>
          Send a Message
        </h3>
        <p style={{ fontSize: '.82rem', color: 'var(--slate-400)', marginBottom: 24 }}>
          We typically respond within 24 hours
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 16 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Issue Type</label>
            <select className="form-select" value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option value="bug">Bug Report</option>
              <option value="feature">Feature Request</option>
              <option value="question">General Question</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Subject</label>
            <input className="form-input" placeholder="Brief description of your issue"
              value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 20 }}>
          <label className="form-label">Message</label>
          <textarea className="form-textarea"
            placeholder="Describe your issue in detail — what happened, what you expected, and any steps to reproduce it."
            value={form.message}
            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
            style={{ minHeight: 130 }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn-secondary"
            onClick={() => setForm({ subject: '', message: '', type: 'bug' })}>
            Clear
          </button>
          <button className="btn-primary" onClick={handleSubmit}>
            Send Message
          </button>
        </div>
      </div>

    </div>
  );
}