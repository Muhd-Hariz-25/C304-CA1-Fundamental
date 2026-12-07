// Benard segment
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './components/Login';
import RecordForm from './components/RecordForm';
import TransactionList from './components/TransactionList';
import Dashboard from './components/Dashboard';
import STALLS from './data/stalls.json';
import initialInvoicesData from './data/invoices.json';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null); // null = shows Login screen
  const [activePage, setActivePage] = useState('dashboard'); // 'dashboard' | 'records' | 'add' | 'edit'
  const [selectedStallUen, setSelectedStallUen] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [invoices, setInvoices] = useState(initialInvoicesData);
  const [editingInvoice, setEditingInvoice] = useState(null);

  // Handle Login
  const handleLogin = (user) => {
    setCurrentUser(user);
    setSelectedStallUen(user.role === 'manager' ? 'All' : user.stallUen);
    setSelectedYear('All');
    setSelectedMonth('All');
    setActivePage('dashboard');
  };

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setEditingInvoice(null);
    setSelectedStallUen('All');
    setSelectedYear('All');
    setSelectedMonth('All');
    setActivePage('dashboard');
  };

  // Add a new invoice record
  const addInvoice = (newInv) => {
    const generatedId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
    setInvoices([{ ...newInv, id: generatedId, status: 'Active' }, ...invoices]);
  };

  const updateInvoice = (updatedInvoice) => {
    setInvoices((currentInvoices) =>
      currentInvoices.map((invoice) =>
        invoice.id === updatedInvoice.id ? updatedInvoice : invoice
      )
    );
    setEditingInvoice(null);
    setActivePage('records');
  };

  const handleEditInvoice = (invoice) => {
    setEditingInvoice(invoice);
    setActivePage('edit');
  };

  const handleBackToRecords = () => {
    setEditingInvoice(null);
    setActivePage('records');
  };

  // Mark an invoice as Voided (Manager only)
  const voidInvoice = (id) => {
    setInvoices(
      invoices.map((inv) => (inv.id === id ? { ...inv, status: 'Voided' } : inv))
    );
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

        const validUens = STALLS.map((s) => s.stallUen.toUpperCase());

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

  // Enforce stall scope: Staff can ONLY ever see their own stall's data
  const effectiveStallUen =
    currentUser?.role === 'staff' ? currentUser.stallUen : selectedStallUen;

  // Filter invoices by effective Stall UEN, Year, and Month
  const filteredInvoices = invoices.filter((inv) => {
    const matchesStall = effectiveStallUen === 'All' || inv.stallUen === effectiveStallUen;
    const matchesYear = selectedYear === 'All' || inv.startDate.startsWith(selectedYear);
    const matchesMonth = selectedMonth === 'All' || inv.startDate.slice(5, 7) === selectedMonth;
    return matchesStall && matchesYear && matchesMonth;
  });

  return (
    <div className="app-container">
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        activePage={activePage}
        setActivePage={setActivePage}
        selectedStallUen={effectiveStallUen}
        setSelectedStallUen={setSelectedStallUen}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        stalls={STALLS}
      />

      <main className="main-content">
        {!currentUser ? (
          <Login stalls={STALLS} onLogin={handleLogin} />
        ) : (
          <>
            {activePage === 'dashboard' && (
              <Dashboard
                invoices={filteredInvoices}
                stalls={STALLS}
                selectedStallUen={effectiveStallUen}
                selectedYear={selectedYear}
                selectedMonth={selectedMonth}
              />
            )}

            {activePage === 'records' && (
              <TransactionList
                invoices={filteredInvoices}
                stalls={STALLS}
                role={currentUser.role}
                onVoid={voidInvoice}
                onEdit={handleEditInvoice}
                onNavigateAdd={() => setActivePage('add')}
              />
            )}

            {(activePage === 'add' || (activePage === 'edit' && editingInvoice)) && (
              <RecordForm
                stalls={STALLS}
                selectedStallUen={
                  effectiveStallUen === 'All' ? STALLS[0].stallUen : effectiveStallUen
                }
                role={currentUser.role}
                invoice={activePage === 'edit' ? editingInvoice : null}
                onAdd={addInvoice}
                onUpdate={updateInvoice}
                onBack={handleBackToRecords}
              />
            )}
          </>
        )}
      </main>

      {currentUser && (
        <Footer
          onImportJSON={handleImportJSON}
          onExportJSON={handleExportJSON}
          totalCount={filteredInvoices.length}
        />
      )}
    </div>
  );
}

export default App;
