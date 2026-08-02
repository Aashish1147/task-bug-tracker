import React from 'react';
import { Plus, UserPlus, Filter, Search, ShieldAlert } from 'lucide-react';

export default function Navbar({
  searchTerm,
  setSearchTerm,
  priorityFilter,
  setPriorityFilter,
  onOpenTaskModal,
  onOpenUserModal
}) {
  return (
    <header style={{
      height: '70px',
      borderBottom: '1px solid var(--border-color)',
      background: 'var(--bg-glass)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem'
    }}>
      {/* Search & Filter Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, maxWidth: '600px' }}>
        <div style={{ position: 'relative', width: '280px' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search tasks, bugs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '36px', height: '38px', borderRadius: '20px' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Filter size={15} style={{ color: 'var(--text-muted)' }} />
          <select
            className="form-control"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            style={{ height: '38px', padding: '0 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}
          >
            <option value="">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button onClick={onOpenUserModal} className="btn btn-secondary">
          <UserPlus size={16} />
          <span>New User</span>
        </button>

        <button onClick={() => onOpenTaskModal()} className="btn btn-primary">
          <Plus size={16} />
          <span>Create Task / Bug</span>
        </button>
      </div>
    </header>
  );
}
