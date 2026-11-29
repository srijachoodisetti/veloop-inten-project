import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDestructive?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  isDestructive = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3 animate-fade-in">
      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-md w-100 position-relative text-center">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={onCancel}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="p-3 rounded-circle bg-warning-subtle text-warning d-inline-flex align-items-center justify-content-center mb-3">
          <AlertTriangle size={32} />
        </div>

        <h4 className="text-white fw-bold mb-2">{title}</h4>
        <p className="text-secondary small mb-4">{message}</p>

        <div className="d-flex gap-2 justify-content-center">
          <button
            type="button"
            className="btn btn-outline-secondary rounded-pill px-4 flex-grow-1"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className={`btn rounded-pill px-4 flex-grow-1 fw-bold ${
              isDestructive ? 'btn-danger' : 'btn-warning text-dark'
            }`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
