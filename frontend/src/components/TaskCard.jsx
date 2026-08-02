import React from 'react';
import { User, Calendar, Trash2, Edit3, ArrowRight, ArrowLeft } from 'lucide-react';

export default function TaskCard({ task, users, onUpdateStatus, onAssign, onEdit, onDelete }) {
  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'CRITICAL': return 'badge-priority badge-critical';
      case 'HIGH': return 'badge-priority badge-high';
      case 'MEDIUM': return 'badge-priority badge-medium';
      default: return 'badge-priority badge-low';
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '1.1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      {/* Header Tags & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className={getPriorityBadgeClass(task.priority)}>
          {task.priority}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
          <button onClick={() => onEdit(task)} className="btn-icon" title="Edit Task">
            <Edit3 size={14} />
          </button>
          <button onClick={() => onDelete(task.id)} className="btn-icon" style={{ color: '#ef4444' }} title="Delete Task">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Task Title & Description */}
      <div>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', marginBottom: '0.3rem', lineHeight: 1.3 }}>
          {task.title}
        </h4>
        {task.description && (
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {task.description}
          </p>
        )}
      </div>

      {/* Assignee Selector & Created Date */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.6rem', borderTop: '1px solid var(--border-color)', fontSize: '0.78rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <User size={14} style={{ color: 'var(--text-muted)' }} />
          <select
            className="form-control"
            value={task.assignedTo?.id || ''}
            onChange={(e) => onAssign(task.id, e.target.value ? Number(e.target.value) : null)}
            style={{
              padding: '0.2rem 0.4rem',
              fontSize: '0.78rem',
              height: 'auto',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '4px',
              border: 'none',
              color: task.assignedTo ? 'white' : 'var(--text-muted)'
            }}
          >
            <option value="">Unassigned</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>
                {u.username} ({u.role})
              </option>
            ))}
          </select>
        </div>

        {task.createdDate && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)' }}>
            <Calendar size={12} />
            <span>{new Date(task.createdDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>

      {/* Status Movement Quick Action Bar */}
      <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
        {task.status !== 'TODO' && (
          <button
            onClick={() => onUpdateStatus(task.id, task.status === 'DONE' ? 'IN_PROGRESS' : 'TODO')}
            className="btn btn-secondary"
            style={{ flex: 1, padding: '0.3rem', fontSize: '0.72rem', justifyContent: 'center' }}
          >
            <ArrowLeft size={12} />
            {task.status === 'DONE' ? 'In Progress' : 'To Do'}
          </button>
        )}
        {task.status !== 'DONE' && (
          <button
            onClick={() => onUpdateStatus(task.id, task.status === 'TODO' ? 'IN_PROGRESS' : 'DONE')}
            className="btn btn-primary"
            style={{ flex: 1, padding: '0.3rem', fontSize: '0.72rem', justifyContent: 'center' }}
          >
            {task.status === 'TODO' ? 'In Progress' : 'Mark Done'}
            <ArrowRight size={12} />
          </button>
        )}
      </div>
    </div>
  );
}
