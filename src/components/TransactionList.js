import React, { useState } from 'react';

function TransactionList({ invoices, stalls, role, onVoid, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');

  const getStallInfo = (stallUen) => {
    return stalls.find(s => s.stallUen === stallUen);
  };

  // Search filter by Invoice ID, Name, Stall UEN, or Stall Name
  const searchedInvoices = invoices.filter(inv => {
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h3 style={{ margin: 0 }}>📒 Invoice Ledger</h3>
        <input
          type="text"
          placeholder="Search UEN, Stall Name, Invoice ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '0.45rem 0.75rem', borderRadius: '4px', border: '1px solid #ccc', minWidth: '260px' }}
        />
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
              <tr><td colSpan="9" style={{ textAlign: 'center' }}>No matching invoices found.</td></tr>
            ) : (
              searchedInvoices.map(inv => {
                const stall = getStallInfo(inv.stallUen);
                return (
                  <tr key={inv.id} className={inv.status === 'Voided' ? 'row-voided' : ''}>
                    <td><strong>{inv.id}</strong></td>
                    <td>
                      <div><strong>{stall ? stall.stallName : 'Unknown Stall'}</strong></div>
                      <small style={{ color: '#666' }}>UEN: {inv.stallUen}</small>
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
                    <td>
                      {inv.receipt ? <span title={inv.receipt}>📎 View</span> : '-'}
                    </td>
                    <td>
                      <span className={`status-pill ${inv.status.toLowerCase()}`}>
                        {inv.status}
                      </span>
                    </td>
                    {role === 'manager' && (
                      <td className="action-buttons">
                        {inv.status === 'Active' && (
                          <button className="btn-void" onClick={() => onVoid(inv.id)}>
                            Void
                          </button>
                        )}
                        <button className="btn-delete" onClick={() => onDelete(inv.id)}>
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionList;
