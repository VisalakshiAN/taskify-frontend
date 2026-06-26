import { useState, useEffect, useCallback, useRef } from 'react';
import { taskAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import TaskModal   from '../components/TaskModal';
import DeleteModal from '../components/DeleteModal';
import toast       from 'react-hot-toast';

export default function Tasks() {
  const [tasks,        setTasks]        = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [search,       setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal,    setShowModal]    = useState(false);
  const [editTask,     setEditTask]     = useState(null);
  const [deleteTask,   setDeleteTask]   = useState(null);
  const debounceRef = useRef(null);

  const fetchTasks = useCallback(async (s = '', sf = '') => {
    try {
      const res = await taskAPI.getAll(s, sf);
      setTasks(res.data);
    } catch { toast.error('Failed to load tasks'); }
    finally  { setLoading(false); }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleSearch = (val) => {
    setSearch(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchTasks(val, statusFilter), 350);
  };
  const handleFilter = (val) => { setStatusFilter(val); fetchTasks(search, val); };

  const handleSave = async (form) => {
    try {
      if (editTask) { await taskAPI.update(editTask.id, form); toast.success('Task updated!'); }
      else          { await taskAPI.create(form);              toast.success('Task created!'); }
      setShowModal(false); setEditTask(null);
      fetchTasks(search, statusFilter);
    } catch (err) { toast.error(err.message || 'Failed to save'); }
  };

  const handleDelete = async () => {
    try {
      await taskAPI.remove(deleteTask.id);
      toast.success('Task deleted');
      setDeleteTask(null);
      fetchTasks(search, statusFilter);
    } catch { toast.error('Failed to delete'); }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title">My Tasks</h2>
          <p className="page-sub">Manage and track all your tasks</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditTask(null); setShowModal(true); }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Task
        </button>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <input className="search-input" placeholder="Search tasks…" value={search} onChange={e => handleSearch(e.target.value)} />
        </div>
        <select className="filter-select" value={statusFilter} onChange={e => handleFilter(e.target.value)}>
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Filter Pills */}
      <div className="filter-pills">
        {['', 'Pending', 'In Progress', 'Completed'].map(s => (
          <button key={s} className={`pill ${statusFilter === s ? 'active' : ''}`} onClick={() => handleFilter(s)}>
            {s || 'All'}
            <span className="pill-count">
              {s === '' ? tasks.length : tasks.filter(t => t.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="task-table-wrap">
        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--slate-300)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-6l-2 3H10l-2-3H2"/>
                <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
              </svg>
            </div>
            <h3>{search || statusFilter ? 'No tasks match your filters' : 'No tasks yet'}</h3>
            <p>{search || statusFilter ? 'Try different search terms.' : 'Click "Add Task" to get started.'}</p>
          </div>
        ) : (
          <table className="task-table">
            <thead>
              <tr><th>#</th><th>Task</th><th>Status</th><th>Created</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {tasks.map((task, i) => (
                <tr key={task.id}>
                  <td style={{ color:'var(--slate-400)', fontSize:'.78rem' }}>{i + 1}</td>
                  <td>
                    <div className="task-title">{task.title}</div>
                    {task.description && <div className="task-desc">{task.description.length > 60 ? task.description.slice(0,60)+'…' : task.description}</div>}
                  </td>
                  <td><StatusBadge status={task.status} /></td>
                  <td><span className="task-date">{formatDate(task.created_at)}</span></td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-edit"   onClick={() => { setEditTask(task); setShowModal(true); }}>Edit</button>
                      <button className="btn-delete" onClick={() => setDeleteTask(task)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal  && <TaskModal  task={editTask}   onSave={handleSave}   onClose={() => { setShowModal(false); setEditTask(null); }} />}
      {deleteTask && <DeleteModal task={deleteTask} onConfirm={handleDelete} onClose={() => setDeleteTask(null)} />}
    </>
  );
}
