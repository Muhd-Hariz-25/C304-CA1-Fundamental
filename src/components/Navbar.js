import React from 'react';

function Navbar({
  currentUser,
  onLogout,
  activePage,
  setActivePage,
  selectedStallUen,
  setSelectedStallUen,
  selectedMonth,
  setSelectedMonth,
  availableMonths,
  stalls,
}) {
  const currentStall = stalls.find((s) => s.stallUen === selectedStallUen);

  const formatMonthLabel = (ym) => {
    const [year, month] = ym.split('-');
    const date = new Date(year, Number(month) - 1);
    return date.toLocaleString('en-SG', { month: 'short', year: 'numeric' });
  };

  return (
    <header className="navbar">
      {/* Left: Brand */}
      <div className="nav-left">
        <button
          type="button"
          className="brand-btn"
          onClick={() => currentUser && setActivePage('dashboard')}
        >
          🍜 Fundamentals
        </button>
      </div>

      {/* Center: Page Links */}
      <nav className="nav-center">
        {currentUser ? (
          <>
            <button
              type="button"
              className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActivePage('dashboard')}
            >
              📊 Dashboard
            </button>
            <button
              type="button"
              className={`nav-link ${activePage === 'records' ? 'active' : ''}`}
              onClick={() => setActivePage('records')}
            >
              📒 Records
            </button>
            <button
              type="button"
              className={`nav-link ${activePage === 'add' ? 'active' : ''}`}
              onClick={() => setActivePage('add')}
            >
              ➕ New Invoice
            </button>
          </>
        ) : (
          <span style={{ color: '#94a3b8', fontSize: '0.88rem', padding: '0.35rem 0.75rem' }}>
            Hawker Invoice & Ledger System
          </span>
        )}
      </nav>

      {/* Right: Filters, Logged-in User & Log Out */}
      <div className="nav-right">
        {currentUser ? (
          <>
            <div className="nav-selectors">
              {/* Only Managers can switch between stalls */}
              {currentUser.role === 'manager' && (
                <select
                  aria-label="Stall Filter"
                  value={selectedStallUen}
                  onChange={(e) => setSelectedStallUen(e.target.value)}
                >
                  <option value="All">All Stalls</option>
                  {stalls.map((stall) => (
                    <option key={stall.stallUen} value={stall.stallUen}>
                      {stall.stallName} ({stall.stallUen})
                    </option>
                  ))}
                </select>
              )}

              <select
                aria-label="Month Filter"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                <option value="All">All Months</option>
                {availableMonths.map((ym) => (
                  <option key={ym} value={ym}>
                    {formatMonthLabel(ym)}
                  </option>
                ))}
              </select>
            </div>

            <div className="user-badge">
              <span className="user-avatar">
                {currentUser.role === 'manager' ? '👔' : '👨‍🍳'}
              </span>
              <div className="user-meta">
                <span className="user-name">{currentUser.name}</span>
                <span className="user-role">
                  {currentUser.role === 'manager'
                    ? 'Manager'
                    : `${currentStall ? currentStall.stallName : ''} (${currentUser.stallUen})`}
                </span>
              </div>
            </div>

            <button type="button" className="btn-logout" onClick={onLogout}>
              Log Out
            </button>
          </>
        ) : (
          <span className="user-badge">
            <span className="user-avatar">🔒</span>
            <span className="user-name">Guest</span>
          </span>
        )}
      </div>
    </header>
  );
}

export default Navbar;
