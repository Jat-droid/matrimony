'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Heart, Menu, X, ChevronDown } from 'lucide-react';

export default function UserHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simulating auth state

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: '#ffffff', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        <div className="container flex justify-between items-center relative py-3 md:py-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold" style={{ fontSize: '1.75rem', color: 'var(--primary)' }} onClick={() => setIsMobileMenuOpen(false)}>
            <Heart size={32} fill="var(--primary)" />
            <span style={{ color: 'var(--primary)', letterSpacing: '-0.5px' }}>Eternity Matrimony</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 mobile-only">
            <button style={{ color: '#334155', background: 'transparent', border: 'none', cursor: 'pointer' }} onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Navigation Links - Shaadi Style (Minimal) */}
          <nav className={`${isMobileMenuOpen ? 'flex-col-mobile absolute top-full left-0 right-0 mt-0 p-4 bg-white shadow-lg' : 'hidden'} md:flex gap-6 lg:gap-8 items-center`} style={{ fontWeight: 500, width: isMobileMenuOpen ? '100vw' : 'auto', zIndex: 50, color: '#334155', fontSize: '0.95rem' }}>
            
            {!isLoggedIn ? (
              <>
                <Link href="#" className="hover:text-primary transition-colors py-2 md:py-0 w-full md:w-auto text-center md:text-left" style={{ whiteSpace: 'nowrap' }} onClick={() => setIsMobileMenuOpen(false)}>About us</Link>
                <Link href="#" className="hover:text-primary transition-colors py-2 md:py-0 w-full md:w-auto text-center md:text-left" style={{ whiteSpace: 'nowrap' }} onClick={() => setIsMobileMenuOpen(false)}>Help</Link>
                <button onClick={() => { setIsMobileMenuOpen(false); setIsLoginModalOpen(true); }} className="hover:text-primary flex items-center gap-1 justify-center transition-colors w-full md:w-auto py-2 md:py-0 mt-2 md:mt-0" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'inherit', font: 'inherit', whiteSpace: 'nowrap' }}>
                  Login <ChevronDown size={16} color="currentColor" />
                </button>
                <Link href="/register" className="btn btn-primary w-full md:w-auto text-center" style={{ padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.9rem' }} onClick={() => setIsMobileMenuOpen(false)}>
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link href="/search" className="hover:text-primary transition-colors py-2 md:py-0 w-full md:w-auto text-center md:text-left" onClick={() => setIsMobileMenuOpen(false)}>Matches</Link>
                <Link href="/vendors" className="hover:text-primary transition-colors py-2 md:py-0 w-full md:w-auto text-center md:text-left" onClick={() => setIsMobileMenuOpen(false)}>Vendors</Link>
                <div className="flex items-center gap-4 mt-2 md:mt-0 pt-2 md:pt-0" style={isMobileMenuOpen ? { borderTop: '1px solid #e2e8f0' } : {}}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      V
                    </div>
                  </div>
                  <button className="text-muted hover:text-primary transition-colors" onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}>Logout</button>
                </div>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Login / Registration Modal */}
      {isLoginModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '450px', padding: '2rem', background: '#ffffff', borderRadius: '1rem', color: '#0f172a', position: 'relative' }}>
            <button onClick={() => setIsLoginModalOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}>
              <X size={24} />
            </button>
            <h2 style={{ textAlign: 'center', fontSize: '1.5rem', marginBottom: '1.5rem', color: '#0f172a' }}>Welcome Back</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setIsLoginModalOpen(false); }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, marginBottom: '0.25rem', color: '#64748b' }}>Email</label>
                <input required type="email" className="input" placeholder="Enter your email" style={{ width: '100%', backgroundColor: 'white', color: '#0f172a' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, marginBottom: '0.25rem', color: '#64748b' }}>Password</label>
                <input required type="password" className="input" placeholder="Enter password" style={{ width: '100%', backgroundColor: 'white', color: '#0f172a' }} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', fontSize: '1.125rem', boxShadow: '0 10px 15px -3px rgba(244, 63, 94, 0.3)' }}>
                Login
              </button>
            </form>
            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
                Don't have an account? <Link href="/register" onClick={() => setIsLoginModalOpen(false)} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Create your profile</Link>
              </p>
            </div>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.75rem', color: '#64748b' }}>
              By continuing, you agree to our <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>T&C</a> and <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Privacy Policy</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
