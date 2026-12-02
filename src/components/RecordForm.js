import React, { useState, useEffect } from 'react';

function RecordForm({ stalls, selectedStallUen, onAdd }) {
  const [stallUen, setStallUen] = useState(selectedStallUen);
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [type, setType] = useState('Receivable');
  const [amount, setAmount] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);

  useEffect(() => {
    setStallUen(selectedStallUen);
  }, [selectedStallUen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount || parseFloat(amount) <= 0) return;

    onAdd({
      stallUen,
      name: name.trim(),
      startDate,
      endDate,
      type,
      amount: parseFloat(amount),
      receipt: receiptFile ? receiptFile.name : null,
    });

    setName('');
    setEndDate('');
    setAmount('');
    setReceiptFile(null);
    e.target.reset();
  };

  return (
    <div className="card form-card">
      <h3>➕ Record New Invoice</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Stall (UEN)</label>
          <select value={stallUen} onChange={(e) => setStallUen(e.target.value)}>
            {stalls.map(s => (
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

        <div className="form-group">
          <label>Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Receivable">Receivable (Money In)</option>
            <option value="Payable">Payable (Money Out)</option>
          </select>
        </div>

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

        <div className="form-group">
          <label>Upload Invoice / Receipt (Optional)</label>
          <input 
            type="file" 
            accept="image/*,.pdf" 
            onChange={(e) => setReceiptFile(e.target.files[0])} 
          />
        </div>

        <button type="submit" className="btn-primary">Save Invoice</button>
      </form>
    </div>
  );
}

export default RecordForm;
