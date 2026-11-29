import React from 'react';
import { useXP } from '../../hooks/useXP';
import { CircleCheck, Zap, AlertCircle, Info, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast, clearToast } = useXP();

  if (!toast) return null;

  const iconMap = {
    success: <CircleCheck size={18} className="text-success" />,
    achievement: <Zap size={18} className="text-gold" />,
    warning: <AlertCircle size={18} className="text-warning" />,
    info: <Info size={18} className="text-info" />,
  };

  return (
    <div className="toast-notification-wrapper position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1090 }}>
      <div className={`toast-card p-3 rounded-3 shadow-lg border border-${toast.type} d-flex align-items-start gap-3`}>
        <div className="toast-icon-box mt-1">{iconMap[toast.type]}</div>
        <div className="flex-grow-1">
          <h6 className="mb-0 text-white fw-bold small">{toast.title}</h6>
          <p className="mb-0 text-secondary small" style={{ fontSize: '0.8rem' }}>
            {toast.message}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-icon-only text-secondary"
          onClick={clearToast}
          aria-label="Dismiss toast"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
};

export default ToastNotification;
