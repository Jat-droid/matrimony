'use client';
import { useState } from 'react';
import { Users, CreditCard, Activity, ArrowUp, ArrowDown } from 'lucide-react';

export default function AdminDashboard() {
  const [userList, setUserList] = useState([
    { id: 1, name: 'Siddharth Roy', email: 'sid.roy@example.com', date: 'Today, 10:42 AM', status: 'Pending' },
    { id: 2, name: 'Neha Gupta', email: 'neha.g@example.com', date: 'Today, 09:15 AM', status: 'Pending' },
    { id: 3, name: 'Rahul Desai', email: 'rahul.d@example.com', date: 'Yesterday', status: 'Verified' },
    { id: 4, name: 'Pooja Verma', email: 'pooja.v@example.com', date: 'Yesterday', status: 'Verified' },
  ]);

  const handleReview = (id) => {
    setUserList(prev => prev.map(user => user.id === id ? { ...user, status: 'Verified' } : user));
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Overview</h1>
      
      <div className="md:grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Users', value: '45,231', icon: Users, change: '+1,234', positive: true },
          { label: 'Paid Subscriptions', value: '12,845', icon: CreditCard, change: '+456', positive: true },
          { label: 'Total Revenue (INR)', value: '₹ 84.5L', icon: Activity, change: '+12%', positive: true },
          { label: 'Active Vendors', value: '1,432', icon: Store => <Activity size={24} color="var(--primary)" />, change: '-12', positive: false },
        ].map(stat => {
          return (
            <div key={stat.label} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="flex justify-between items-start">
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--surface-alt)', borderRadius: '0.5rem' }}>
                  {typeof stat.icon === 'function' ? stat.icon() : <stat.icon size={24} color="var(--primary)" />}
                </div>
                <span className="flex items-center font-medium" style={{ fontSize: '0.875rem', color: stat.positive ? '#10b981' : '#f43f5e', gap: '0.25rem' }}>
                  {stat.positive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                  {stat.change}
                </span>
              </div>
              <div>
                <h3 className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500, margin: '0 0 0.25rem 0' }}>{stat.label}</h3>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0 }}>{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mobile-col-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 700, margin: 0 }}>Recent User Registrations</h3>
            <button onClick={() => alert("Navigating to all users...")} style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Name</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Email</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Date</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Status</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {userList.map((user, i) => (
                  <tr key={user.id} style={{ borderBottom: i !== userList.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 500 }}>{user.name}</td>
                    <td className="text-muted" style={{ padding: '1rem 0' }}>{user.email}</td>
                    <td className="text-muted" style={{ padding: '1rem 0' }}>{user.date}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', backgroundColor: user.status === 'Pending' ? 'rgba(234, 88, 12, 0.1)' : 'rgba(5, 150, 105, 0.1)', color: user.status === 'Pending' ? '#ea580c' : '#059669', border: user.status === 'Pending' ? '1px solid rgba(234, 88, 12, 0.2)' : '1px solid rgba(5, 150, 105, 0.2)', fontWeight: 600 }}>
                        {user.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0' }}>
                      {user.status === 'Pending' ? (
                        <button onClick={() => handleReview(user.id)} style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '0.875rem', background: 'none', border: 'none', cursor: 'pointer' }}>Approve</button>
                      ) : (
                        <span className="text-muted" style={{ fontSize: '0.875rem' }}>Done</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', margin: '0 0 1.5rem 0' }}>Recent Vendor Upgrades</h3>
          <div className="flex flex-col gap-4">
            {[
              { name: 'Royal Palace Venue', plan: '6 Months Boost', amount: '₹ 15,000' },
              { name: 'Clicks Photography', plan: '3 Months Boost', amount: '₹ 8,500' },
              { name: 'Elegance Makeup', plan: '1 Year Premium', amount: '₹ 25,000' },
            ].map((vendor, i) => (
              <div key={i} className="flex justify-between items-center pb-4" style={{ borderBottom: i !== 2 ? '1px solid var(--border)' : 'none' }}>
                <div>
                  <h4 style={{ fontWeight: 500, margin: '0 0 0.25rem 0', fontSize: '0.875rem' }}>{vendor.name}</h4>
                  <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>{vendor.plan}</p>
                </div>
                <span style={{ fontWeight: 700, color: '#059669' }}>{vendor.amount}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-outline" onClick={() => alert('Generating revenue report...')} style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', fontSize: '0.875rem' }}>View Revenue Reports</button>
        </div>
      </div>
    </div>
  );
}
