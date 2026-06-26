import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../services/api';
import toast from 'react-hot-toast';

const Bar = ({ label, value, max, color }) => {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="bar-row">
      <div className="bar-label">{label}</div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width:`${pct}%`, background:color }} />
      </div>
      <div className="bar-value">{value}</div>
    </div>
  );
};

const Donut = ({ segments, size = 140 }) => {
  const r = 52, cx = 70, cy = 70;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  return (
    <svg width={size} height={size} viewBox="0 0 140 140">
      {total === 0 ? (
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--slate-200)" strokeWidth="18" />
      ) : (
        segments.map((seg, i) => {
          const dash = (seg.value / total) * circ;
          const gap  = circ - dash;
          const el = (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={seg.color} strokeWidth="18"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              style={{ transform:'rotate(-90deg)', transformOrigin:'70px 70px', transition:'stroke-dasharray .5s ease' }}
            />
          );
          offset += dash;
          return el;
        })
      )}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--slate-800)">{total}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fill="var(--slate-400)">Total</text>
    </svg>
  );
};

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:6}}>
    <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

const STAT_ICONS = {
  total:      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  rate:       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  inProgress: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  pending:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
};

export default function Reports() {
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      const res = await taskAPI.getAll();
      setTasks(res.data);
    } catch { toast.error('Failed to load report data'); }
    finally  { setLoading(false); }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const total      = tasks.length;
  const pending    = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;
  const completed  = tasks.filter(t => t.status === 'Completed').length;
  const compRate   = total === 0 ? 0 : Math.round((completed / total) * 100);

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key   = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-GB', { weekday:'short' });
    const count = tasks.filter(t => t.created_at?.slice(0, 10) === key).length;
    return { label, count, key };
  });
  const maxDay = Math.max(...last7.map(d => d.count), 1);

  const donutSegments = [
    { label:'Completed',   value:completed,  color:'#16a34a' },
    { label:'In Progress', value:inProgress, color:'#3b82f6' },
    { label:'Pending',     value:pending,    color:'#d97706' },
  ];

  const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });

  if (loading) return <div className="spinner-wrap" style={{ marginTop:80 }}><div className="spinner" /></div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="page-title">Reports</h2>
          <p className="page-sub">Overview of your task activity and progress</p>
        </div>
        <button className="btn-secondary" onClick={fetchTasks}>
          <RefreshIcon />Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ marginBottom:24 }}>
        {[
          { label:'Total Tasks',     value:total,        sub:`All tasks`,                          cls:'purple', icon:STAT_ICONS.total      },
          { label:'Completion Rate', value:`${compRate}%`, sub:`${completed} of ${total} done`,   cls:'green',  icon:STAT_ICONS.rate       },
          { label:'In Progress',     value:inProgress,   sub:`${total ? Math.round(inProgress/total*100):0}% of tasks`, cls:'blue', icon:STAT_ICONS.inProgress },
          { label:'Pending',         value:pending,      sub:`${total ? Math.round(pending/total*100):0}% of tasks`,    cls:'amber', icon:STAT_ICONS.pending   },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-num">{s.value}</div>
              <div className="stat-lbl">{s.label}</div>
              <div style={{ fontSize:'.68rem', color:'var(--slate-400)', marginTop:2 }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="report-grid">
        <div className="report-card">
          <div className="report-card-header">
            <h3 className="report-card-title">Status Breakdown</h3>
            <span className="report-card-sub">All tasks</span>
          </div>
          <div className="donut-wrap">
            <Donut segments={donutSegments} />
            <div className="donut-legend">
              {donutSegments.map(s => (
                <div className="legend-row" key={s.label}>
                  <span className="legend-dot" style={{ background:s.color }} />
                  <span className="legend-label">{s.label}</span>
                  <span className="legend-val">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="report-card">
          <div className="report-card-header">
            <h3 className="report-card-title">Tasks Created — Last 7 Days</h3>
            <span className="report-card-sub">Daily activity</span>
          </div>
          <div className="bars-wrap">
            {last7.map(d => (
              <Bar key={d.key} label={d.label} value={d.count} max={maxDay} color="var(--purple-500)" />
            ))}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="report-card" style={{ marginTop:20 }}>
        <div className="report-card-header">
          <h3 className="report-card-title">Overall Completion Progress</h3>
          <span className="report-card-sub">{compRate}% complete</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width:`${total ? completed/total*100 : 0}%`, background:'#16a34a' }} />
          <div className="progress-fill" style={{ width:`${total ? inProgress/total*100 : 0}%`, background:'var(--blue-500)' }} />
          <div className="progress-fill" style={{ width:`${total ? pending/total*100 : 0}%`, background:'var(--amber-600)' }} />
        </div>
        <div className="progress-legend">
          <span><span className="legend-dot" style={{background:'#16a34a'}} />Completed ({completed})</span>
          <span><span className="legend-dot" style={{background:'var(--blue-500)'}} />In Progress ({inProgress})</span>
          <span><span className="legend-dot" style={{background:'var(--amber-600)'}} />Pending ({pending})</span>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="report-card" style={{ marginTop:20 }}>
        <div className="report-card-header">
          <h3 className="report-card-title">Recent Tasks</h3>
          <span className="report-card-sub">Last 5 added</span>
        </div>
        {tasks.length === 0 ? (
          <p style={{ color:'var(--slate-400)', fontSize:'.875rem', padding:'12px 0' }}>No tasks yet.</p>
        ) : (
          <table className="task-table">
            <thead><tr><th>Title</th><th>Status</th><th>Created</th></tr></thead>
            <tbody>
              {tasks.slice(0,5).map(t => (
                <tr key={t.id}>
                  <td>
                    <div className="task-title">{t.title}</div>
                    {t.description && <div className="task-desc">{t.description.slice(0,50)}{t.description.length>50?'…':''}</div>}
                  </td>
                  <td><span className={`badge ${t.status==='Pending'?'pending':t.status==='In Progress'?'in-progress':'completed'}`}>{t.status}</span></td>
                  <td><span className="task-date">{formatDate(t.created_at)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
