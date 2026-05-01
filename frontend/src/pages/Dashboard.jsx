import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Plus, Trash2, CheckCircle, Circle, LogOut, User, Settings as SettingsIcon } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks/');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle) return;
    try {
      await api.post('/tasks/', { title: newTitle, description: newDesc });
      setNewTitle('');
      setNewDesc('');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await api.put(`/tasks/${task.id}`, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar glass">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '10px', 
            background: 'var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CheckCircle color="white" size={24} />
          </div>
          <h2 style={{ fontSize: '1.2rem' }}>Primetrade</h2>
        </div>

        <nav style={{ flex: 1 }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '1px' }}>Menu</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="btn btn-primary" style={{ justifyContent: 'flex-start' }}>
              <CheckCircle size={18} /> Tasks
            </div>
            <div className="btn btn-outline" style={{ border: 'none', justifyContent: 'flex-start', color: 'var(--text-muted)' }}>
              <User size={18} /> Profile
            </div>
            <div className="btn btn-outline" style={{ border: 'none', justifyContent: 'flex-start', color: 'var(--text-muted)' }}>
              <SettingsIcon size={18} /> Settings
            </div>
          </div>
        </nav>

        <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               {user?.email[0].toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{user?.email.split('@')[0]}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user?.role}</div>
            </div>
          </div>
          <button onClick={logout} className="btn btn-outline" style={{ width: '100%', color: 'var(--danger)' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Task Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage your workspace and track progress.</p>
          </div>
          {user?.role === 'admin' && (
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-color)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
              ADMIN MODE
            </div>
          )}
        </header>

        <section className="glass" style={{ padding: '30px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Create New Task</h3>
          <form onSubmit={handleAddTask} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: '15px', alignItems: 'flex-start' }}>
            <div className="input-group" style={{ margin: 0 }}>
              <input 
                placeholder="Task title..." 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="input-group" style={{ margin: 0 }}>
              <input 
                placeholder="Description (optional)..." 
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Plus size={20} /> Add Task
            </button>
          </form>
        </section>

        <section>
          <h3 style={{ marginBottom: '20px' }}>Recent Tasks ({tasks.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tasks.length === 0 && <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No tasks found. Start by adding one!</div>}
            {tasks.map(task => (
              <div key={task.id} className="glass animate-fade-in" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                <button 
                  onClick={() => handleToggleTask(task)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-muted)' }}
                >
                  {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                </button>
                <div style={{ flex: 1 }}>
                  <h4 style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'var(--text-muted)' : 'var(--text-main)', marginBottom: '4px' }}>
                    {task.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{task.description}</p>
                </div>
                <button 
                  onClick={() => handleDeleteTask(task.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', opacity: 0.6 }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = 0.6}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
