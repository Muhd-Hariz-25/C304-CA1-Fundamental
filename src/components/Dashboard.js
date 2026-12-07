// Benard Segment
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

function Dashboard({ invoices, stalls, selectedStallUen, selectedYear, selectedMonth }) {
  const activeInvoices = invoices.filter(inv => inv.status === 'Active');

  const totalReceivable = activeInvoices
    .filter(inv => inv.type === 'Receivable')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const totalPayable = activeInvoices
    .filter(inv => inv.type === 'Payable')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const netCashflow = totalReceivable - totalPayable;

  const isAllStalls = selectedStallUen === 'All';
  const currentStall = stalls.find(s => s.stallUen === selectedStallUen);

  // Extract sorted unique YYYY-MM months from active invoices
  const uniqueMonths = Array.from(
    new Set(activeInvoices.map(inv => inv.startDate.slice(0, 7)))
  ).sort();

  const formatMonthLabel = (ym) => {
    const [year, month] = ym.split('-');
    const date = new Date(year, Number(month) - 1);
    return date.toLocaleString('en-SG', { month: 'short', year: 'numeric' });
  };

  // Switch Bar Chart data dynamically: By Stall (All) vs. By Month (Single Store)
  const barData = isAllStalls
    ? {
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
      }
    : {
        labels: uniqueMonths.map(formatMonthLabel),
        datasets: [
          {
            label: 'Receivable ($)',
            data: uniqueMonths.map(month =>
              activeInvoices
                .filter(inv => inv.startDate.startsWith(month) && inv.type === 'Receivable')
                .reduce((sum, inv) => sum + inv.amount, 0)
            ),
            backgroundColor: '#2ecc71',
          },
          {
            label: 'Payable ($)',
            data: uniqueMonths.map(month =>
              activeInvoices
                .filter(inv => inv.startDate.startsWith(month) && inv.type === 'Payable')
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

  const monthSuffix = selectedMonth === 'All'
    ? `${selectedYear === 'All' ? 'All Years' : selectedYear} — All Months`
    : `${new Date(2026, Number(selectedMonth) - 1).toLocaleString('en-SG', {
        month: 'short',
      })}${selectedYear === 'All' ? ' (All Years)' : ` ${selectedYear}`}`;

  return (
    <section className="dashboard-section">
      <h2>
        📊 {isAllStalls
          ? `Manager Overview (${monthSuffix})`
          : `${currentStall ? currentStall.stallName : selectedStallUen} — ${monthSuffix}`}
      </h2>
      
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
          <h3>
            {isAllStalls
              ? `Receivables vs. Payables by Stall (${monthSuffix})`
              : `Monthly Receivables vs. Payables (${monthSuffix})`}
          </h3>
          <Bar data={barData} options={{ responsive: true }} />
        </div>
        <div className="chart-box doughnut-box">
          <h3>Invoice Split ({monthSuffix})</h3>
          <Doughnut data={doughnutData} options={{ responsive: true }} />
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
