import React from 'react';
import TaskCard from './TaskCard';
import { Circle, Clock, CheckCircle2, Plus } from 'lucide-react';

export default function KanbanBoard({ tasks, users, onUpdateStatus, onAssign, onEdit, onDelete, onAddNewInColumn }) {
  const columns = [
    {
      id: 'TODO',
      title: 'To Do',
      color: 'var(--status-todo)',
      icon: Circle,
      tasks: tasks.filter(t => t.status === 'TODO')
    },
    {
      id: 'IN_PROGRESS',
      title: 'In Progress',
      color: 'var(--status-in-progress)',
      icon: Clock,
      tasks: tasks.filter(t => t.status === 'IN_PROGRESS')
    },
    {
      id: 'DONE',
      title: 'Done',
      color: 'var(--status-done)',
      icon: CheckCircle2,
      tasks: tasks.filter(t => t.status === 'DONE')
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', height: '100%', alignItems: 'start' }}>
      {columns.map(col => {
        const IconComponent = col.icon;
        return (
          <div
            key={col.id}
            style={{
              background: 'rgba(15, 23, 42, 0.4)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: 'calc(100vh - 180px)'
            }}
          >
            {/* Column Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <IconComponent size={18} style={{ color: col.color }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'white' }}>{col.title}</h3>
                <span style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.15rem 0.6rem',
                  borderRadius: '12px'
                }}>
                  {col.tasks.length}
                </span>
              </div>
              <button
                onClick={() => onAddNewInColumn(col.id)}
                className="btn-icon"
                title={`Add task to ${col.title}`}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Task Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', paddingRight: '0.2rem', flex: 1 }}>
              {col.tasks.length === 0 ? (
                <div style={{
                  border: '2px dashed rgba(255,255,255,0.08)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '2rem 1rem',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem'
                }}>
                  No tasks in {col.title}
                </div>
              ) : (
                col.tasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    users={users}
                    onUpdateStatus={onUpdateStatus}
                    onAssign={onAssign}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
