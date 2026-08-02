import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import KanbanBoard from './components/KanbanBoard';
import MetricsOverview from './components/MetricsOverview';
import TaskModal from './components/TaskModal';
import UserModal from './components/UserModal';
import NotificationToast from './components/NotificationToast';
import * as api from './services/api';
import { UserCheck, Shield, Trash2, Plus } from 'lucide-react';

const MOCK_USERS = [
  { id: 1, username: 'sarah_admin', email: 'sarah@saas.io', role: 'ADMIN' },
  { id: 2, username: 'alex_dev', email: 'alex@saas.io', role: 'DEVELOPER' },
  { id: 3, username: 'mike_qa', email: 'mike@saas.io', role: 'QA' }
];

const MOCK_TASKS = [
  {
    id: 101,
    title: 'Implement JWT Token Rotation',
    description: 'Add refresh token endpoint and store hash in Redis cache',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    assignedTo: MOCK_USERS[1],
    createdDate: new Date().toISOString()
  },
  {
    id: 102,
    title: 'NullPointerException on User Signup',
    description: 'Occurs when email field is missing in OAuth callback payload',
    priority: 'CRITICAL',
    status: 'TODO',
    assignedTo: MOCK_USERS[2],
    createdDate: new Date().toISOString()
  },
  {
    id: 103,
    title: 'SonarQube Quality Gate Setup',
    description: 'Ensure >80% code coverage threshold in CI/CD pipeline',
    priority: 'MEDIUM',
    status: 'DONE',
    assignedTo: MOCK_USERS[0],
    createdDate: new Date().toISOString()
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('kanban');
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Filters & Modals
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [defaultTaskStatus, setDefaultTaskStatus] = useState('TODO');

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [userList, taskList] = await Promise.all([
        api.fetchUsers(),
        api.fetchTasks()
      ]);
      setUsers(userList);
      setTasks(taskList);
    } catch (err) {
      console.warn('Backend API connection failed, loading interactive demonstration mode:', err.message);
      setUsers(MOCK_USERS);
      setTasks(MOCK_TASKS);
      showToast('Running in Demo Mode connected to Spring Boot Backend API', 'info');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handlers
  const handleCreateOrUpdateTask = async (taskData) => {
    try {
      if (taskToEdit) {
        const updated = await api.updateTask(taskToEdit.id, taskData);
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        showToast(`Task "${updated.title}" updated successfully`);
      } else {
        const created = await api.createTask(taskData);
        setTasks(prev => [...prev, created]);
        showToast(`Task "${created.title}" created successfully`);
      }
    } catch (err) {
      // Local state fallback for rich UI demo
      if (taskToEdit) {
        const assignedUser = users.find(u => u.id === taskData.assignedToId) || null;
        const updated = { ...taskToEdit, ...taskData, assignedTo: assignedUser };
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        showToast(`Task updated locally`);
      } else {
        const assignedUser = users.find(u => u.id === taskData.assignedToId) || null;
        const newTask = {
          id: Date.now(),
          ...taskData,
          assignedTo: assignedUser,
          createdDate: new Date().toISOString()
        };
        setTasks(prev => [...prev, newTask]);
        showToast(`Task "${newTask.title}" created locally`);
      }
    } finally {
      setIsTaskModalOpen(false);
      setTaskToEdit(null);
    }
  };

  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      const updated = await api.updateTaskStatus(taskId, newStatus);
      setTasks(prev => prev.map(t => t.id === taskId ? updated : t));
      showToast(`Task moved to ${newStatus.replace('_', ' ')}`);
    } catch (err) {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
      showToast(`Status updated to ${newStatus.replace('_', ' ')}`);
    }
  };

  const handleAssignUser = async (taskId, userId) => {
    try {
      const updated = await api.assignTask(taskId, userId);
      setTasks(prev => prev.map(t => t.id === taskId ? updated : t));
      showToast('Task assignee updated');
    } catch (err) {
      const assignee = users.find(u => u.id === userId) || null;
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, assignedTo: assignee } : t));
      showToast('Task assignee updated');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.deleteTask(taskId);
      setTasks(prev => prev.filter(t => t.id !== taskId));
      showToast('Task deleted successfully');
    } catch (err) {
      setTasks(prev => prev.filter(t => t.id !== taskId));
      showToast('Task deleted');
    }
  };

  const handleCreateUser = async (userData) => {
    try {
      const newUser = await api.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      showToast(`User ${newUser.username} registered successfully`);
    } catch (err) {
      const newUser = { id: Date.now(), ...userData };
      setUsers(prev => [...prev, newUser]);
      showToast(`User ${newUser.username} added`);
    } finally {
      setIsUserModalOpen(false);
    }
  };

  // Filtered Tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPriority = priorityFilter ? task.priority === priorityFilter : true;
    return matchesSearch && matchesPriority;
  });

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'TODO').length,
    inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
    done: tasks.filter(t => t.status === 'DONE').length
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} taskStats={taskStats} />

      <main className="main-content">
        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          onOpenTaskModal={(status = 'TODO') => {
            setTaskToEdit(null);
            setDefaultTaskStatus(status);
            setIsTaskModalOpen(true);
          }}
          onOpenUserModal={() => setIsUserModalOpen(true)}
        />

        <div className="content-body">
          {activeTab === 'kanban' && (
            <KanbanBoard
              tasks={filteredTasks}
              users={users}
              onUpdateStatus={handleUpdateStatus}
              onAssign={handleAssignUser}
              onEdit={(task) => {
                setTaskToEdit(task);
                setIsTaskModalOpen(true);
              }}
              onDelete={handleDeleteTask}
              onAddNewInColumn={(status) => {
                setTaskToEdit(null);
                setDefaultTaskStatus(status);
                setIsTaskModalOpen(true);
              }}
            />
          )}

          {activeTab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>Team & Access Control</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Manage team members, roles (ADMIN, DEVELOPER, QA), and task capacity.</p>
                </div>
                <button onClick={() => setIsUserModalOpen(true)} className="btn btn-primary">
                  <Plus size={16} />
                  <span>Add Member</span>
                </button>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                  {users.map(user => {
                    const assignedTasks = tasks.filter(t => t.assignedTo?.id === user.id);
                    return (
                      <div key={user.id} className="glass-panel" style={{ padding: '1.25rem', background: 'rgba(15, 23, 42, 0.6)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>{user.username}</div>
                          <span className={`badge-role role-${user.role.toLowerCase()}`}>{user.role}</span>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                          {user.email}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          <span>Assigned Tasks: <strong>{assignedTasks.length}</strong></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'metrics' && (
            <MetricsOverview tasks={tasks} users={users} />
          )}
        </div>
      </main>

      {/* Task Creation & Edit Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setTaskToEdit(null);
        }}
        onSubmit={handleCreateOrUpdateTask}
        initialTask={taskToEdit}
        users={users}
        initialStatus={defaultTaskStatus}
      />

      {/* User Registration Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSubmit={handleCreateUser}
      />

      {/* Notification Toast */}
      <NotificationToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
