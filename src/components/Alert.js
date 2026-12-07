// Hariz segment, Alert component
import React from 'react';

function Alert({ isOpen, title, message, onProceed, onBack }) {
  if (!isOpen) return null;

  return (
    <div className="alert-overlay">
      <section
        className="alert-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-title"
        aria-describedby="alert-message"
      >
        <h2 id="alert-title">{title}</h2>
        <p id="alert-message">{message}</p>
        <div className="alert-actions">
          <button type="button" className="btn-secondary" onClick={onBack}>
            Back
          </button>
          <button type="button" className="alert-proceed" onClick={onProceed}>
            Proceed
          </button>
        </div>
      </section>
    </div>
  );
}

export function FormAlert({ isOpen, title, message, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="alert-overlay">
      <section
        className="alert-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="form-alert-title"
        aria-describedby="form-alert-message"
      >
        <h2 id="form-alert-title">{title}</h2>
        <p id="form-alert-message">{message}</p>
        <div className="alert-actions">
          <button type="button" className="btn-primary" onClick={onClose}>
            OK
          </button>
        </div>
      </section>
    </div>
  );
}

export default Alert;
