import React from 'react';
import { Kanban, Users, BarChart3, ShieldCheck, Bug } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, taskStats }) {
  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-glass)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem'
    }}>
      {/* Brand Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem 1.5rem 0.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <Bug size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'white', letterSpacing: '-0.3px' }}>TrackerSaaS</h2>
          <span style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Enterprise Bug OS</span>
        </div>
      </div>

      {/* Nav Menu */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '1.5rem', flex: 1 }}>
        <button
          onClick={() => setActiveTab('kanban')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: activeTab === 'kanban' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: activeTab === 'kanban' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'kanban' ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            borderLeft: activeTab === 'kanban' ? '3px solid var(--accent-primary)' : '3px solid transparent'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Kanban size={18} />
            <span>Kanban Board</span>
          </div>
          {taskStats.total > 0 && (
            <span style={{
              background: activeTab === 'kanban' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.08)',
              color: 'white',
              fontSize: '0.75rem',
              padding: '0.1rem 0.5rem',
              borderRadius: '10px'
            }}>
              {taskStats.total}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('users')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: activeTab === 'users' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: activeTab === 'users' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'users' ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            borderLeft: activeTab === 'users' ? '3px solid var(--accent-primary)' : '3px solid transparent'
          }}
        >
          <Users size={18} />
          <span>Team & Roles</span>
        </button>

        <button
          onClick={() => setActiveTab('metrics')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: activeTab === 'metrics' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: activeTab === 'metrics' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: activeTab === 'metrics' ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            borderLeft: activeTab === 'metrics' ? '3px solid var(--accent-primary)' : '3px solid transparent'
          }}
        >
          <BarChart3 size={18} />
          <span>Analytics & Audit</span>
        </button>
      </nav>

      {/* Footer Info */}
      <div className="glass-panel" style={{ padding: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.85rem'
        }}>
          <ShieldCheck size={16} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white' }}>Spring Boot 3</div>
          <div style={{ fontSize: '0.7rem', color: '#10b981' }}>SonarQube Ready</div>
        </div>
      </div>
    </aside>
  );
}
