import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import TaskCard from './TaskCard';
import CreateTaskModal from './CreateTaskModal';
import TaskDetailModal from './TaskDetailModal';

const BoardView = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ priority: '', assignedTo: '', due: '' });
  const isAdmin = user?.role === 'admin';

  const fetchBoard = useCallback(async () => {
    try {
      const res = await api.get(`/boards/${id}`);
      setBoard(res.data.data);
      setMembers(res.data.data.members || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load board');
    }
  }, [id]);

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get(`/boards/${id}/tasks`);
      setTasks(res.data.data || []);
    } catch (err) {
      // ignore
    }
  }, [id]);

  const fetchUsers = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const res = await api.get('/users');
      setUsers(res.data.data || []);
    } catch (_) {}
  }, [isAdmin]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchBoard(), fetchTasks(), fetchUsers()]);
    setLoading(false);
  }, [fetchBoard, fetchTasks, fetchUsers]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleTaskUpdate = async (taskId, updates) => {
    try {
      const res = await api.put(`/tasks/${taskId}`, updates);
      const updated = res.data.data;
      setTasks(prev => prev.map(t => t._id === updated._id ? updated : t));
      setSelectedTask(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const handleTaskDelete = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(prev => prev.filter(t => t._id !== taskId));
      setSelectedTask(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleCreateTask = async (data) => {
    try {
      const res = await api.post(`/boards/${id}/tasks`, data);
      setTasks(prev => [...prev, res.data.data]);
      setShowCreateModal(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Create failed');
    }
  };

  const statuses = ['Todo', 'InProgress', 'Done'];
  const statusLabels = { Todo: 'To Do', InProgress: 'In Progress', Done: 'Done' };
  const columnClasses = { Todo: 'todo-column', InProgress: 'progress-column', Done: 'done-column' };
  const filteredTasks = tasks.filter(task => {
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.assignedTo && task.assignedTo?._id !== filters.assignedTo) return false;
    if (filters.due) {
      if (!task.dueDate) return false;
      const due = new Date(task.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (filters.due === 'overdue' && due >= today) return false;
      if (filters.due === 'upcoming' && due < today) return false;
    }
    return true;
  });
  const getTasksByStatus = (status) => filteredTasks.filter(t => t.status === status);

  const memberOptions = members.map(m => ({ value: m._id, label: m.name || m.email }));

  if (loading) return <div className="text-center mt-5"><div className="spinner-border" /></div>;
  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  if (!board) return <div className="container mt-4"><div className="alert alert-warning">Board not found</div></div>;

  return (
    <div className="page-shell">
      <div className="container">
      <div className="page-header">
        <div>
          <Link to="/" className="btn btn-outline-secondary btn-sm mb-3">Back to Dashboard</Link>
          <span className="eyebrow">{members.length} members</span>
          <h1>{board.title}</h1>
          {board.description && <p className="text-muted">{board.description}</p>}
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            New Task
          </button>
          {isAdmin && (
            <Link to={`/boards/${id}/edit`} className="btn btn-outline-secondary">
              Edit Board
            </Link>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <div>
          <label className="form-label">Priority</label>
          <select className="form-select" value={filters.priority} onChange={e => setFilters(prev => ({ ...prev, priority: e.target.value }))}>
            <option value="">All priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label className="form-label">Assignee</label>
          <select className="form-select" value={filters.assignedTo} onChange={e => setFilters(prev => ({ ...prev, assignedTo: e.target.value }))}>
            <option value="">All assignees</option>
            {memberOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Due date</label>
          <select className="form-select" value={filters.due} onChange={e => setFilters(prev => ({ ...prev, due: e.target.value }))}>
            <option value="">Any due date</option>
            <option value="upcoming">Upcoming</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
        <button className="btn btn-outline-secondary align-self-end" onClick={() => setFilters({ priority: '', assignedTo: '', due: '' })}>Clear</button>
      </div>

      <div className="row kanban-board">
        {statuses.map(status => (
          <div className="col-md-4 mb-4" key={status}>
            <div className={`kanban-column ${columnClasses[status]}`}>
              <div className="kanban-header">
                <h5 className="mb-0 d-flex justify-content-between">
                  {statusLabels[status]}
                  <span className="count-badge">{getTasksByStatus(status).length}</span>
                </h5>
              </div>
              <div className="kanban-body">
                {getTasksByStatus(status).length === 0 ? (
                  <p className="text-muted text-center empty-column">No tasks</p>
                ) : (
                  getTasksByStatus(status).map(task => (
                    <TaskCard key={task._id} task={task} onClick={() => setSelectedTask(task)} />
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <CreateTaskModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateTask}
          members={memberOptions}
          users={users}
          isAdmin={isAdmin}
          boardId={id}
        />
      )}

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleTaskUpdate}
          onDelete={handleTaskDelete}
          isAdmin={isAdmin}
          members={memberOptions}
          users={users}
        />
      )}
      </div>
    </div>
  );
};

export default BoardView;
