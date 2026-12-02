import React, { useState, useRef } from 'react';
import RecordForm from './components/RecordForm';
import TransactionList from './components/TransactionList';
import Dashboard from './components/Dashboard';
import STALLS from './data/stalls.json';
import initialInvoicesData from './data/invoices.json';
import './App.css';

function App() {
  const [role, setRole] = useState('manager');
  const [selectedStallUen, setSelectedStallUen] = useState('All');
  const [invoices, setInvoices] = useState(initialInvoicesData);
  const fileInputRef = useRef(null);

  // Add a new invoice record
  const addInvoice = (newInv) => {
    const generatedId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
    setInvoices([{ ...newInv, id: generatedId, status: 'Active' }, ...invoices]);
  };

  // Mark an invoice as Voided (Manager only)
  const voidInvoice = (id) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: 'Voided' } : inv
    ));
  };

  // Permanently delete an invoice (Manager only)
  const deleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  // Import JSON file handler with UEN validation
  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        
        if (!Array.isArray(parsedData)) {
          alert('Invalid JSON format: Expected an array of invoices.');
          return;
        }

        const validUens = STALLS.map(s => s.stallUen.toUpperCase());

        const formattedInvoices = parsedData.map((item, index) => {
          const normalizedUen = item.stallUen ? item.stallUen.toUpperCase().trim() : '';
          return {
            id: item.id || `INV-${1000 + index}`,
            stallUen: validUens.includes(normalizedUen) ? normalizedUen : STALLS[0].stallUen,
            name: item.name || 'Untitled Invoice',
            startDate: item.startDate || new Date().toISOString().split('T')[0],
            endDate: item.endDate || '',
            type: item.type === 'Payable' ? 'Payable' : 'Receivable',
            amount: Number(item.amount) || 0,
            receipt: item.receipt || null,
            status: item.status === 'Voided' ? 'Voided' : 'Active',
          };
        });

        setInvoices(formattedInvoices);
        alert(`Successfully imported ${formattedInvoices.length} invoices!`);
      } catch (err) {
        alert('Error reading JSON file. Please check that the syntax is valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = null;
  };

  // Export current state to downloadable JSON
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(invoices, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `hawker_invoices_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filter invoices by Stall UEN
  const filteredInvoices = selectedStallUen === 'All' 
    ? invoices 
    : invoices.filter(inv => inv.stallUen === selectedStallUen);

  return (
    <div className="app-container">
      <header className="navbar">
        <h1>🍜 HawkerLedger Invoice Manager</h1>
        
        <div className="controls">
          <label>
            Role: 
            <select value={role} onChange={(e) => {
              setRole(e.target.value);
              if (e.target.value === 'staff' && selectedStallUen === 'All') {
                setSelectedStallUen(STALLS[0].stallUen);
              }
            }}>
              <option value="staff">Stall Staff</option>
              <option value="manager">Owner / Manager</option>
            </select>
          </label>

          <label>
            Stall Filter: 
            <select value={selectedStallUen} onChange={(e) => setSelectedStallUen(e.target.value)}>
              {role === 'manager' && <option value="All">All Stalls (Overview)</option>}
              {STALLS.map(stall => (
                <option key={stall.stallUen} value={stall.stallUen}>
                  {stall.stallName} (UEN: {stall.stallUen})
                </option>
              ))}
            </select>
          </label>

          <div className="json-actions">
            <input 
              type="file" 
              accept=".json" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleImportJSON} 
            />
            <button type="button" className="btn-json" onClick={() => fileInputRef.current.click()}>
              📂 Import JSON
            </button>
            <button type="button" className="btn-json" onClick={handleExportJSON}>
              💾 Export JSON
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {role === 'manager' && (
          <Dashboard invoices={invoices} stalls={STALLS} />
        )}

        <div className="workspace-grid">
          <RecordForm 
            stalls={STALLS} 
            selectedStallUen={selectedStallUen === 'All' ? STALLS[0].stallUen : selectedStallUen}
            onAdd={addInvoice} 
          />

          <TransactionList 
            invoices={filteredInvoices} 
            stalls={STALLS}
            role={role}
            onVoid={voidInvoice}
            onDelete={deleteInvoice}
          />
        </div>
      </main>
    </div>
  );
}

export default App;