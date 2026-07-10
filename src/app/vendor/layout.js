'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Store, BarChart3, Image as ImageIcon, CreditCard, Bell, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { usePathname } from 'next/navigation';

export default function VendorLayout({ children }) {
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
    <div className="min-h-screen flex w-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
      {/* Mobile Overlay */}
      <div 
        className={`mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside className={`glass w-64 flex flex-col p-4 sticky top-0 h-screen md:flex mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`} style={{ borderRight: '1px solid var(--border)' }}>
        <div className="flex justify-between items-center mb-8">
          <Link href="/vendor" className="flex items-center gap-2 text-primary font-bold" style={{ fontSize: '1.25rem' }} onClick={() => setIsMobileMenuOpen(false)}>
            <Store size={24} fill="currentColor" />
            <span>Vendor Hub</span>
          </Link>
          <button className="mobile-only text-muted" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col flex-1 gap-2">
          <Link href="/vendor" className="hover-lift" style={getLinkStyle('/vendor', true)} onClick={() => setIsMobileMenuOpen(false)}>
            <BarChart3 size={20} /> <span style={{ marginTop: '2px' }}>Dashboard</span>
          </Link>
          <Link href="/vendor/profile" className="hover-lift" style={getLinkStyle('/vendor/profile')} onClick={() => setIsMobileMenuOpen(false)}>
            <User size={20} /> <span style={{ marginTop: '2px' }}>Profile & Gallery</span>
          </Link>
          <Link href="/vendor/boost" className="hover-lift" style={getLinkStyle('/vendor/boost')} onClick={() => setIsMobileMenuOpen(false)}>
            <CreditCard size={20} /> <span style={{ marginTop: '2px' }}>Boost Plans</span>
          </Link>
        </nav>
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="glass p-4 sticky top-0 z-30 flex justify-between items-center" style={{ borderBottom: '1px solid var(--border)' }}>
           <div className="flex items-center gap-3">
             <button className="mobile-only text-slate-800" onClick={toggleMobileMenu} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
               <Menu size={24} />
             </button>
             <h2 className="font-semibold m-0 text-xl truncate">Vendor Portal</h2>
           </div>
           <div className="flex gap-4 items-center">
             <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
               {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <button className="btn btn-outline md:flex hidden" style={{ padding: '0.5rem', borderRadius: '50%' }}>
               <Bell size={20} />
             </button>
             <div className="flex items-center gap-2">
               <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
                 G
               </div>
               <span className="font-medium text-sm md:block hidden">Glamour Makeup</span>
             </div>
           </div>
        </header>
        
        <main className="p-4 md:p-6 flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
