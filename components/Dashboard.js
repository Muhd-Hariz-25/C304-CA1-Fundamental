import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function Dashboard({ invoices, stalls }) {
  const activeInvoices = invoices.filter(inv => inv.status === 'Active');

  const totalReceivable = activeInvoices
    .filter(inv => inv.type === 'Receivable')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const totalPayable = activeInvoices
    .filter(inv => inv.type === 'Payable')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const netCashflow = totalReceivable - totalPayable;

  // Bar Chart: Match invoices by stallUen
  const barData = {
    labels: stalls.map(s => `${s.stallName} (${s.stallUen})`),
    datasets: [
      {
        label: 'Receivable ($)',
        data: stalls.map(stall =>
          activeInvoices
            .filter(inv => inv.stallUen === stall.stallUen && inv.type === 'Receivable')
            .reduce((sum, inv) => sum + inv.amount, 0)
        ),
        backgroundColor: '#2ecc71',
      },
      {
        label: 'Payable ($)',
        data: stalls.map(stall =>
          activeInvoices
            .filter(inv => inv.stallUen === stall.stallUen && inv.type === 'Payable')
            .reduce((sum, inv) => sum + inv.amount, 0)
        ),
        backgroundColor: '#e74c3c',
      },
    ],
  };

  const doughnutData = {
    labels: ['Receivable (Inflow)', 'Payable (Outflow)'],
    datasets: [
      {
        data: [totalReceivable, totalPayable],
        backgroundColor: ['#2ecc71', '#e74c3c'],
      },
    ],
  };

  return (
    <section className="dashboard-section">
      <h2>📊 Manager Invoice Overview</h2>
      
      <div className="kpi-cards">
        <div className="card income">
          <h4>Total Receivable</h4>
          <p>${totalReceivable.toFixed(2)}</p>
        </div>
        <div className="card expense">
          <h4>Total Payable</h4>
          <p>${totalPayable.toFixed(2)}</p>
        </div>
        <div className="card profit">
          <h4>Net Balance</h4>
          <p>${netCashflow.toFixed(2)}</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-box">
          <h3>Receivables vs. Payables by Stall UEN</h3>
          <Bar data={barData} options={{ responsive: true }} />
        </div>
        <div className="chart-box doughnut-box">
          <h3>Overall Invoice Split</h3>
          <Doughnut data={doughnutData} options={{ responsive: true }} />
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
