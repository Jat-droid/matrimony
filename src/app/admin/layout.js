'use client';
import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, Store, DollarSign, Settings, LogOut, FileText, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const getLinkStyle = (path, exact = false) => {
    const isActive = exact ? pathname === path : pathname.startsWith(path);
    return {
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      backgroundColor: isActive ? 'var(--primary)' : 'transparent',
      color: isActive ? '#ffffff' : 'var(--text-muted)',
      fontWeight: isActive ? 600 : 500,
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      lineHeight: 1,
      transition: 'all 0.2s ease',
    };
  };

  return (
    <div className="min-h-screen flex w-full bg-surface-alt">
      {/* Mobile Overlay */}
      <div 
        className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside className={`glass-card w-64 flex flex-col h-screen sticky top-0 md:flex mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`} style={{ borderRight: '1px solid var(--border)', borderRadius: 0, borderTop: 0, borderBottom: 0, borderLeft: 0 }}>
        <div className="p-6 flex justify-between items-center" style={{ borderBottom: '1px solid var(--border)' }}>
          <Link href="/admin" className="flex items-center gap-2 font-bold" style={{ fontSize: '1.25rem', color: 'var(--primary)' }} onClick={() => setIsMobileMenuOpen(false)}>
            <Settings size={24} />
            <span style={{ color: 'var(--text-main)' }}>Admin Panel</span>
          </Link>
          <button className="mobile-only text-muted" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col flex-1 gap-2" style={{ padding: '1rem' }}>
          <Link href="/admin" className="hover-lift" style={getLinkStyle('/admin', true)} onClick={() => setIsMobileMenuOpen(false)}>
            <LayoutDashboard size={20} /> <span style={{ marginTop: '2px' }}>Dashboard</span>
          </Link>
          <Link href="/admin/users" className="hover-lift" style={getLinkStyle('/admin/users')} onClick={() => setIsMobileMenuOpen(false)}>
            <Users size={20} /> <span style={{ marginTop: '2px' }}>User Management</span>
          </Link>
          <Link href="/admin/vendors" className="hover-lift" style={getLinkStyle('/admin/vendors')} onClick={() => setIsMobileMenuOpen(false)}>
            <Store size={20} /> <span style={{ marginTop: '2px' }}>Vendor Management</span>
          </Link>
          <Link href="/admin/revenue" className="hover-lift" style={getLinkStyle('/admin/revenue')} onClick={() => setIsMobileMenuOpen(false)}>
            <DollarSign size={20} /> <span style={{ marginTop: '2px' }}>Revenue & GST</span>
          </Link>
          <Link href="/admin/reports" className="hover-lift" style={getLinkStyle('/admin/reports')} onClick={() => setIsMobileMenuOpen(false)}>
            <FileText size={20} /> <span style={{ marginTop: '2px' }}>Reports</span>
          </Link>
        </nav>
        <div className="p-4" style={{ borderTop: '1px solid var(--border)' }}>
           <button className="flex items-center gap-3 w-full text-left transition-colors text-muted hover:text-primary font-medium" style={{ padding: '0.75rem', borderRadius: '0.375rem', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', lineHeight: 1 }}>
             <LogOut size={20} /> <span style={{ marginTop: '2px' }}>Logout</span>
           </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0" style={{ backgroundColor: 'var(--surface-alt)' }}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex justify-between items-center glass-card" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
           <div className="flex items-center gap-3">
             <button className="mobile-only text-slate-800" onClick={toggleMobileMenu} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
               <Menu size={24} />
             </button>
             <h2 className="font-semibold m-0 truncate" style={{ fontSize: '1.125rem' }}>Super Admin Dashboard</h2>
           </div>
           <div className="flex items-center gap-4">
             <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
               {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <div className="md:block hidden" style={{ textAlign: 'right' }}>
               <p className="font-semibold m-0" style={{ lineHeight: 1.2 }}>Admin User</p>
               <p className="m-0 text-muted" style={{ fontSize: '0.75rem' }}>Super Admin</p>
             </div>
             <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
               A
             </div>
           </div>
        </header>
        
        <main className="flex-1" style={{ padding: '1.5rem', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
