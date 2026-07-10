'use client';
import { useState } from 'react';
import { DollarSign, Download, CreditCard, Activity, TrendingUp } from 'lucide-react';

export default function AdminRevenuePage() {
  const [transactions] = useState([
    { id: 'TXN-10023', user: 'Royal Palace Venue', type: 'Vendor Boost', amount: 15000, date: 'Today, 11:30 AM', status: 'Completed' },
    { id: 'TXN-10022', user: 'Siddharth Roy', type: 'Premium Sub (6 Months)', amount: 2499, date: 'Today, 10:45 AM', status: 'Completed' },
    { id: 'TXN-10021', user: 'Neha Gupta', type: 'Gold Sub (3 Months)', amount: 1499, date: 'Yesterday, 04:20 PM', status: 'Completed' },
    { id: 'TXN-10020', user: 'Glamour Makeup Studio', type: 'Featured Vendor', amount: 5000, date: '12 Oct, 2023', status: 'Completed' },
    { id: 'TXN-10019', user: 'Rahul Desai', type: 'Basic Sub (1 Month)', amount: 499, date: '11 Oct, 2023', status: 'Completed' },
  ]);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <DollarSign size={28} color="var(--primary)" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Revenue & GST</h1>
        </div>
        <button className="btn btn-primary flex items-center gap-2"><Download size={18} /> Export CSV</button>
      </div>

      <div className="md:grid-cols-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Revenue (All Time)', value: '₹ 84,50,000', icon: Activity, subtitle: 'Includes GST' },
          { label: 'GST Collected (18%)', value: '₹ 12,88,983', icon: DollarSign, subtitle: 'Pending Remittance: ₹ 1.2L' },
          { label: 'This Month Earnings', value: '₹ 4,20,500', icon: TrendingUp, subtitle: '+15% from last month' }
        ].map(stat => (
          <div key={stat.label} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex justify-between items-start">
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface-alt)', borderRadius: '0.5rem' }}>
                <stat.icon size={24} color="var(--primary)" />
              </div>
            </div>
            <div>
              <h3 className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500, margin: '0 0 0.25rem 0' }}>{stat.label}</h3>
              <p style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0 }}>{stat.value}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{stat.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Recent Transactions</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Transaction ID</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>User / Vendor</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Type</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Amount (INR)</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>GST (18%)</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Date</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => {
                const gst = (txn.amount * 0.18).toFixed(2);
                return (
                  <tr key={txn.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 500 }}>{txn.id}</td>
                    <td style={{ padding: '1rem 0' }}>{txn.user}</td>
                    <td style={{ padding: '1rem 0' }} className="text-muted">{txn.type}</td>
                    <td style={{ padding: '1rem 0', fontWeight: 600 }}>₹{txn.amount.toLocaleString()}</td>
                    <td style={{ padding: '1rem 0', color: 'var(--primary)' }}>₹{gst}</td>
                    <td style={{ padding: '1rem 0' }} className="text-muted">{txn.date}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '1rem', 
                        fontSize: '0.75rem', 
                        fontWeight: 600,
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        color: '#10b981'
                      }}>
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
