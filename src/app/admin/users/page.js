'use client';
import { useState } from 'react';
import { Users, CheckCircle, XCircle, Search, Filter } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Siddharth Roy', email: 'sid.roy@example.com', profileFor: 'Myself', date: 'Today, 10:42 AM', status: 'Pending' },
    { id: 2, name: 'Neha Gupta', email: 'neha.g@example.com', profileFor: 'My Daughter', date: 'Today, 09:15 AM', status: 'Pending' },
    { id: 3, name: 'Rahul Desai', email: 'rahul.d@example.com', profileFor: 'Myself', date: 'Yesterday', status: 'Active' },
    { id: 4, name: 'Pooja Verma', email: 'pooja.v@example.com', profileFor: 'My Sister', date: 'Yesterday', status: 'Active' },
    { id: 5, name: 'Karan Singh', email: 'karan.s@example.com', profileFor: 'Myself', date: '12 Oct, 2023', status: 'Active' },
  ]);

  const handleApprove = (id) => {
    setUsers(prev => prev.map(user => user.id === id ? { ...user, status: 'Active' } : user));
  };

  const handleReject = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex items-center gap-3 mb-8">
        <Users size={28} color="var(--primary)" />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>User Management</h1>
      </div>

      {/* Controls */}
      <div className="glass-card mb-6" style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="flex items-center gap-2 flex-1" style={{ minWidth: '250px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} className="text-muted" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="text" className="input" placeholder="Search users by name or email..." style={{ paddingLeft: '2.5rem', backgroundColor: 'transparent' }} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline flex items-center gap-2" style={{ padding: '0.5rem 1rem' }}><Filter size={18} /> Filter</button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>User Info</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Profile For</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Registered On</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Status</th>
                <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem 0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 600 }}>{user.name}</span>
                      <span className="text-muted" style={{ fontSize: '0.875rem' }}>{user.email}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0' }}>{user.profileFor}</td>
                  <td style={{ padding: '1rem 0' }} className="text-muted">{user.date}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '1rem', 
                      fontSize: '0.75rem', 
                      fontWeight: 600,
                      backgroundColor: user.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      color: user.status === 'Active' ? '#10b981' : '#f59e0b'
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0' }}>
                    {user.status === 'Pending' ? (
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleApprove(user.id)} className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.875rem' }}>Approve</button>
                        <button onClick={() => handleReject(user.id)} className="btn btn-outline" style={{ padding: '0.4rem 0.75rem', fontSize: '0.875rem', borderColor: '#f43f5e', color: '#f43f5e' }}>Reject</button>
                      </div>
                    ) : (
                      <button className="btn btn-outline" style={{ padding: '0.4rem 0.75rem', fontSize: '0.875rem' }}>View Profile</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
