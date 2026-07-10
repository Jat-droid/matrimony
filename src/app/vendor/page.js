'use client';
import { useState } from 'react';
import { TrendingUp, Users, MessageSquare, Star, ArrowUpRight } from 'lucide-react';

const STATS = [
  { label: 'Total Profile Views', value: '1,248', icon: Users, change: '+12%', color: 'var(--primary)' },
  { label: 'Active Inquiries', value: '34', icon: MessageSquare, change: '+5%', color: 'var(--secondary)' },
  { label: 'Profile Rating', value: '4.8', icon: Star, change: '+0.2', color: '#eab308' },
  { label: 'Boost Performance', value: 'High', icon: TrendingUp, change: 'Active', color: '#10b981' },
];

export default function VendorDashboard() {
  const [inquiries, setInquiries] = useState([
    { id: 1, name: 'Priya S.', date: '2 hours ago', status: 'New' },
    { id: 2, name: 'Rohan M.', date: '5 hours ago', status: 'Replied' },
    { id: 3, name: 'Aarti K.', date: '1 day ago', status: 'New' },
  ]);

  const markAsRead = (id) => {
    setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: 'Read' } : inq));
  };

  const handleBoost = () => alert("Redirecting to Boost Profile page...");
  const handleUpgrade = () => alert("Redirecting to Upgrade Plan page...");
  const handleViewAll = () => alert("Loading all inquiries...");

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      <div className="flex flex-col-mobile md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="mobile-text-xl" style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Welcome back, Glamour Makeup!</h1>
          <p className="text-muted" style={{ margin: 0 }}>Here is what&apos;s happening with your listing today.</p>
        </div>
        <button className="btn btn-primary gap-2 w-full md:w-auto justify-center" onClick={handleBoost}>
           Boost Profile <ArrowUpRight size={18} />
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {STATS.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-6 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: `${stat.color}20`, color: stat.color }}>
                  <Icon size={24} />
                </div>
                <span className="text-sm font-semibold" style={{ color: stat.change.startsWith('+') ? '#10b981' : 'var(--primary)' }}>
                  {stat.change}
                </span>
              </div>
              <div>
                <h3 className="text-muted text-sm font-normal mb-1">{stat.label}</h3>
                <p style={{ fontSize: '1.75rem', fontWeight: 600, margin: 0 }}>{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mobile-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card p-6">
          <h3 className="mb-4" style={{ margin: '0 0 1rem 0' }}>Recent Inquiries</h3>
          <div className="flex flex-col gap-4">
            {inquiries.map((lead) => (
              <div 
                key={lead.id} 
                onClick={() => markAsRead(lead.id)}
                className="flex justify-between items-center p-3 rounded-lg hover:bg-surface-alt transition-colors cursor-pointer" 
                style={{ border: '1px solid var(--border)' }}
              >
                <div className="flex items-center gap-3">
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {lead.name[0]}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>{lead.name}</h4>
                    <p className="text-muted text-xs m-0">{lead.date}</p>
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '1rem', backgroundColor: lead.status === 'New' ? 'var(--primary)' : 'var(--border)', color: lead.status === 'New' ? 'white' : 'inherit' }}>
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
          <button className="btn btn-outline w-full mt-4" onClick={handleViewAll}>View All Inquiries</button>
        </div>

        <div className="glass-card p-6">
          <h3 className="mb-4" style={{ margin: '0 0 1rem 0' }}>Active Boost Plan</h3>
          <div className="p-4 rounded-lg" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="m-0" style={{ fontSize: '1.25rem' }}>3 Months Premium</h4>
              <Star fill="currentColor" size={24} />
            </div>
            <p style={{ opacity: 0.9, marginBottom: '1.5rem', lineHeight: 1.5 }}>Your profile is currently featured on the homepage and appearing at the top of search results in Mumbai.</p>
            <div className="flex justify-between text-sm" style={{ opacity: 0.8 }}>
              <span>Started: Oct 1, 2026</span>
              <span>Expires: Jan 1, 2027</span>
            </div>
          </div>
          <button className="btn btn-outline w-full mt-4 text-primary" style={{ borderColor: 'var(--primary)' }} onClick={handleUpgrade}>Upgrade Plan</button>
        </div>
      </div>
    </div>
  );
}
