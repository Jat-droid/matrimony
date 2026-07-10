'use client';
import { useState } from 'react';
import { Store, CheckCircle, XCircle } from 'lucide-react';

export default function AdminVendorsPage() {
  const [pendingVendors, setPendingVendors] = useState([
    { id: 101, name: 'Golden Catering', contact: 'Ramesh Singh', email: 'hello@goldencatering.in', category: 'Catering', date: 'Today, 02:30 PM', status: 'Pending' },
    { id: 102, name: 'Dream Events Planner', contact: 'Ananya Sharma', email: 'ananya@dreamevents.com', category: 'Planner', date: 'Yesterday, 11:15 AM', status: 'Pending' },
  ]);

  const handleApprove = (id) => {
    setPendingVendors(prev => prev.filter(vendor => vendor.id !== id));
    // In a real app, this would move the vendor to an 'Approved' list and notify them.
    alert('Vendor successfully approved and activated.');
  };

  const handleReject = (id) => {
    setPendingVendors(prev => prev.filter(vendor => vendor.id !== id));
    alert('Vendor request rejected.');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex items-center gap-3 mb-8">
        <Store size={28} color="var(--primary)" />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Vendor Management</h1>
      </div>

      <div className="glass-card mb-8" style={{ padding: '1.5rem', overflow: 'hidden', minHeight: '350px', display: 'flex', flexDirection: 'column' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, margin: 0 }}>Pending Vendor Approvals</h3>
        </div>
        
        {pendingVendors.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p className="text-muted" style={{ textAlign: 'center', margin: 0 }}>No pending vendor requests.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Business Name</th>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Contact Person</th>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Email</th>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Category</th>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Date</th>
                  <th style={{ padding: '0 1rem 0.75rem 0', fontWeight: 500 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingVendors.map((vendor, i) => (
                  <tr key={vendor.id} style={{ borderBottom: i !== pendingVendors.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ padding: '1rem 1rem 1rem 0', fontWeight: 600 }}>{vendor.name}</td>
                    <td className="text-muted" style={{ padding: '1rem 1rem 1rem 0' }}>{vendor.contact}</td>
                    <td className="text-muted" style={{ padding: '1rem 1rem 1rem 0' }}>{vendor.email}</td>
                    <td style={{ padding: '1rem 1rem 1rem 0' }}>
                      <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '1rem', backgroundColor: 'var(--surface-alt)', border: '1px solid var(--border)', fontWeight: 500 }}>
                        {vendor.category}
                      </span>
                    </td>
                    <td className="text-muted" style={{ padding: '1rem 1rem 1rem 0' }}>{vendor.date}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleApprove(vendor.id)} 
                          className="btn btn-primary"
                          style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                        >
                          <CheckCircle size={14} /> Approve
                        </button>
                        <button 
                          onClick={() => handleReject(vendor.id)} 
                          className="btn btn-outline"
                          style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem', borderColor: '#f43f5e', color: '#f43f5e' }}
                        >
                          <XCircle size={14} /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, margin: 0 }}>Active Registered Vendors</h3>
          <button style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '600px' }}>
            <thead>
              <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Business Name</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Category</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Location</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Royal Palace Venue', category: 'Venue', location: 'Mumbai', status: 'Active' },
                { name: 'Glamour Makeup Studio', category: 'Makeup', location: 'Delhi', status: 'Active' },
                { name: 'Clicks Photography', category: 'Photography', location: 'Bangalore', status: 'Active' },
              ].map((vendor, i) => (
                <tr key={i} style={{ borderBottom: i !== 2 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 600 }}>{vendor.name}</td>
                  <td className="text-muted" style={{ padding: '1rem 0' }}>{vendor.category}</td>
                  <td className="text-muted" style={{ padding: '1rem 0' }}>{vendor.location}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', backgroundColor: 'rgba(5, 150, 105, 0.1)', color: '#059669', border: '1px solid rgba(5, 150, 105, 0.2)', fontWeight: 600 }}>
                      {vendor.status}
                    </span>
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
