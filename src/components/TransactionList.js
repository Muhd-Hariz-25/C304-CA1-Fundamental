// hariz segment, Listing of all invoice
import React, { useState } from 'react';
import Alert from './Alert';

function TransactionList({ invoices, stalls, role, onVoid, onEdit, onNavigateAdd }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [invoiceToVoid, setInvoiceToVoid] = useState(null);

  const requestVoidConfirmation = (invoiceId) => setInvoiceToVoid(invoiceId);

  const handleProceed = () => {
    if (!invoiceToVoid) return;
    onVoid(invoiceToVoid);
    setInvoiceToVoid(null);
  };

  const getStallInfo = (stallUen) => {
    return stalls.find((s) => s.stallUen === stallUen);
  };

  // Search filter by Invoice ID, Name, Stall UEN, or Stall Name
  const searchedInvoices = invoices.filter((inv) => {
    const term = searchTerm.toLowerCase();
    const stallInfo = getStallInfo(inv.stallUen);
    const stallName = stallInfo ? stallInfo.stallName.toLowerCase() : '';

    return (
      inv.id.toLowerCase().includes(term) ||
      inv.name.toLowerCase().includes(term) ||
      inv.stallUen.toLowerCase().includes(term) ||
      stallName.includes(term)
    );
  });

  return (
    <div className="card list-card">
      <div className="page-header-row">
        <h2>📒 Invoice Records Ledger</h2>

        <div className="ledger-toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search UEN, Stall Name, Invoice ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {onNavigateAdd && (
            <button type="button" className="btn-primary" onClick={onNavigateAdd}>
              ➕ Add Invoice
            </button>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Stall & UEN</th>
              <th>Invoice Name</th>
              <th>Date Issued</th>
              <th>Type</th>
              <th>Amount</th>
              <th>File</th>
              <th>Status</th>
              {role === 'manager' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {searchedInvoices.length === 0 ? (
              <tr>
                <td colSpan={role === 'manager' ? '9' : '8'} style={{ textAlign: 'center', padding: '2rem' }}>
                  No matching invoices found.
                </td>
              </tr>
            ) : (
              searchedInvoices.map((inv) => {
                const stall = getStallInfo(inv.stallUen);
                return (
                  <tr key={inv.id} className={inv.status === 'Voided' ? 'row-voided' : ''}>
                    <td>
                      <strong>{inv.id}</strong>
                    </td>
                    <td>
                      <div>
                        <strong>{stall ? stall.stallName : 'Unknown Stall'}</strong>
                      </div>
                      <small style={{ color: '#64748b' }}>UEN: {inv.stallUen}</small>
                    </td>
                    <td>{inv.name}</td>
                    <td>
                      {inv.startDate}
                      {inv.endDate && inv.endDate !== inv.startDate ? ` → ${inv.endDate}` : ''}
                    </td>
                    <td>
                      <span className={`type-badge ${inv.type.toLowerCase()}`}>
                        {inv.type}
                      </span>
                    </td>
                    <td className={inv.type === 'Receivable' ? 'text-green' : 'text-red'}>
                      ${inv.amount.toFixed(2)}
                    </td>
                    <td>{inv.receipt ? <span title={inv.receipt}>📎 View</span> : '-'}</td>
                    <td>
                      <span className={`status-pill ${inv.status.toLowerCase()}`}>
                        {inv.status}
                      </span>
                    </td>
                    {role === 'manager' && (
                      <td className="action-buttons">
                        {inv.status === 'Active' && (
                          <>
                            <button
                              type="button"
                              className="btn-edit"
                              onClick={() => onEdit(inv)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-void"
                              onClick={() => requestVoidConfirmation(inv.id)}
                            >
                              Void
                            </button>
                          </>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <Alert
        isOpen={Boolean(invoiceToVoid)}
        title="Void invoice?"
        message={`Are you sure you want to void invoice ${invoiceToVoid}?`}
        onProceed={handleProceed}
        onBack={() => setInvoiceToVoid(null)}
      />
    </div>
  );
}

export default TransactionList;
