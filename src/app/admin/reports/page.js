'use client';
import { FileText, Download, TrendingUp, Users, MessageSquare, Heart } from 'lucide-react';

export default function AdminReportsPage() {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <FileText size={28} color="var(--primary)" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Reports & Analytics</h1>
        </div>
        <button className="btn btn-primary flex items-center gap-2"><Download size={18} /> Download PDF Report</button>
      </div>

      <div className="md:grid-cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Matches Made', value: '8,421', icon: Heart, change: '+12% this month' },
          { label: 'Active Chat Sessions', value: '3,205', icon: MessageSquare, change: '+5% this week' },
          { label: 'Avg. Profile Views', value: '45/day', icon: Users, change: 'Steady' },
          { label: 'Vendor Leads Gen.', value: '1,204', icon: TrendingUp, change: '+24% this month' }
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
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mobile-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Top Vendors Table */}
        <div className="glass-card" style={{ padding: '1.5rem', overflow: 'hidden' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Top Performing Vendors</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '400px' }}>
              <thead>
                <tr className="text-muted" style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Vendor</th>
                  <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Category</th>
                  <th style={{ paddingBottom: '1rem', fontWeight: 500 }}>Leads</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Royal Palace Venue', category: 'Venue', leads: 432 },
                  { name: 'Glamour Studio', category: 'Makeup', leads: 389 },
                  { name: 'Golden Catering', category: 'Catering', leads: 310 },
                  { name: 'Clicks Photo', category: 'Photography', leads: 280 },
                ].map((v, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 600 }}>{v.name}</td>
                    <td style={{ padding: '1rem 0' }} className="text-muted">{v.category}</td>
                    <td style={{ padding: '1rem 0', color: 'var(--primary)', fontWeight: 600 }}>{v.leads}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Demographics Placeholder */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>User Growth Trend</h3>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '250px', backgroundColor: 'var(--surface-alt)', borderRadius: '0.5rem', border: '1px dashed var(--border)' }}>
            <div className="text-center text-muted">
              <TrendingUp size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
              <p>Interactive Chart Visualization Area</p>
              <p style={{ fontSize: '0.75rem' }}>(Requires Chart.js or Recharts integration)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
