import React, { useRef } from 'react';

function Footer({ onImportJSON, onExportJSON, totalCount }) {
  const fileInputRef = useRef(null);

  return (
    <footer className="app-footer">
      <div className="footer-left">
        <strong>🍜 HawkerLedger Invoice Manager</strong>
        <span>• Showing {totalCount} invoice records • Singapore Hawker Centre Operations</span>
      </div>

      <div className="footer-right">
        <input
          type="file"
          accept=".json"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={onImportJSON}
        />
        <button
          type="button"
          className="btn-json"
          onClick={() => fileInputRef.current.click()}
        >
          📂 Import JSON
        </button>
        <button type="button" className="btn-json" onClick={onExportJSON}>
          💾 Export JSON
        </button>
      </div>
    </footer>
  );
}

export default Footer;
