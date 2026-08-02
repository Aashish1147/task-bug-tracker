import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function NotificationToast({ toast, onClose }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.85rem 1.25rem',
      borderRadius: 'var(--radius-md)',
      background: isError ? 'rgba(239, 68, 68, 0.9)' : 'rgba(16, 185, 129, 0.9)',
      backdropFilter: 'blur(8px)',
      color: 'white',
      boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
      animation: 'slideUp 0.2s ease-out'
    }}>
      {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{toast.message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', opacity: 0.8, marginLeft: '0.5rem' }}>
        <X size={14} />
      </button>
    </div>
  );
}
