// Benard Segment
import React, { useState } from 'react';
import USERS from '../data/users.json';

function Login({ stalls, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const matchedUser = USERS.find(
      (u) =>
        u.username.toLowerCase() === username.trim().toLowerCase() &&
        u.password === password
    );

    if (!matchedUser) {
      setError('Invalid username or password.');
      return;
    }

    setError('');
    onLogin(matchedUser);
  };

  const getStallName = (uen) => {
    if (uen === 'All') return 'All Stalls (Full Access)';
    const stall = stalls.find((s) => s.stallUen === uen);
    return stall ? `${stall.stallName} (${uen})` : uen;
  };

  return (
    <div className="login-split-wrapper">
      {/* Left Side: Quick Demo Accounts */}
      <div className="card login-left-panel">
        <h3>⚡ Quick Demo Accounts</h3>
        <p className="demo-subtext">
          Select a role below or enter credentials on the right (Password: <strong>123</strong>)
        </p>

        <div className="demo-list">
          {USERS.map((u) => (
            <button
              key={u.username}
              type="button"
              className="demo-btn"
              onClick={() => onLogin(u)}
            >
              <div>
                <strong>{u.name}</strong>
                <small>{getStallName(u.stallUen)}</small>
              </div>
              <span className={`role-tag ${u.role}`}>
                {u.role === 'manager' ? 'Manager' : 'Staff'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Side: App Name "Fundamentals" Above Login Form */}
      <div className="card login-right-panel">
        <div className="login-brand-header">
          <h1>🍜 Fundamentals</h1>
          <p>Sign in to manage stall invoices & cashflow</p>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="e.g., manager or ahhock"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
