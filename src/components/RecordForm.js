// Hariz segment, Adding&updating of invoice
import React, { useState, useEffect } from 'react';
import { FormAlert } from './Alert';

function RecordForm({ stalls, selectedStallUen, role, invoice, onAdd, onUpdate, onBack }) {
  const [stallUen, setStallUen] = useState(invoice?.stallUen || selectedStallUen);
  const [name, setName] = useState(invoice?.name || '');
  const [startDate, setStartDate] = useState(
    invoice?.startDate || new Date().toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(invoice?.endDate || '');
  const [type, setType] = useState(invoice?.type || 'Receivable');
  const [amount, setAmount] = useState(invoice ? String(invoice.amount) : '');
  const [receiptFile, setReceiptFile] = useState(null);
  const [formAlert, setFormAlert] = useState(null);

  const isStaff = role === 'staff';

  useEffect(() => {
    if (!invoice) setStallUen(selectedStallUen);
  }, [selectedStallUen, invoice]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const missingField = [
      [!stallUen, 'Stall (UEN)'],
      [!name.trim(), 'Invoice Name / Description'],
      [!amount, 'Amount ($ SGD)'],
      [!startDate, 'Date Issued (Start Date)'],
    ].find(([isMissing]) => isMissing);

    if (missingField) {
      setFormAlert({
        title: 'Missing required field',
        message: `Please enter a value for ${missingField[1]}.`,
      });
      return;
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormAlert({
        title: 'Invalid amount',
        message: 'Please enter a valid amount greater than zero.',
      });
      return;
    }

    if (endDate && endDate < startDate) {
      setFormAlert({
        title: 'Invalid end date',
        message: 'The end date must be on or after the start date.',
      });
      return;
    }

    // Enforce locked stall UEN if logged in as Stall Staff
    const effectiveUen = isStaff ? selectedStallUen : stallUen;

    const updatedFields = {
      stallUen: effectiveUen,
      name: name.trim(),
      startDate,
      endDate,
      type,
      amount: numericAmount,
      receipt: receiptFile ? receiptFile.name : invoice?.receipt || null,
    };

    if (invoice) {
      onUpdate({ ...invoice, ...updatedFields });
    } else {
      onAdd(updatedFields);
    }

    if (onBack) onBack();
  };

  return (
    <div className="page-wrapper form-page-wrapper">
      <div className="card form-card">
        <div className="page-header-row">
          <h2>{invoice ? 'Edit Invoice' : '➕ Record New Invoice'}</h2>
          {onBack && (
            <button type="button" className="btn-secondary" onClick={onBack}>
              ← Back to Records
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>
              Stall (UEN) {isStaff && <span style={{ color: '#64748b', fontWeight: 400 }}>(Locked to your stall)</span>}
            </label>
            <select
              value={isStaff ? selectedStallUen : stallUen}
              onChange={(e) => setStallUen(e.target.value)}
              disabled={isStaff}
              style={isStaff ? { backgroundColor: '#f1f5f9', cursor: 'not-allowed', color: '#475569' } : {}}
            >
              {stalls.map((s) => (
                <option key={s.stallUen} value={s.stallUen}>
                  {s.stallName} (UEN: {s.stallUen})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Invoice Name / Description</label>
            <input
              type="text"
              placeholder="e.g., Fresh Chicken Supply or Daily Sales"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Receivable">Receivable (Money In)</option>
                <option value="Payable">Payable (Money Out)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Amount ($ SGD)</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Date Issued (Start Date)</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date (Optional)</label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Upload Invoice / Receipt (Optional)</label>
            {invoice?.receipt && (
              <small>Current file: {invoice.receipt}. Select a new file to replace it.</small>
            )}
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => setReceiptFile(e.target.files[0])}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {invoice ? 'Update Invoice' : 'Save Invoice'}
            </button>
          </div>
        </form>
      </div>
      <FormAlert
        isOpen={Boolean(formAlert)}
        title={formAlert?.title}
        message={formAlert?.message}
        onClose={() => setFormAlert(null)}
      />
    </div>
  );
}

export default RecordForm;
