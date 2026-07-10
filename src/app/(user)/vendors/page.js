'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Star, MapPin, CheckCircle, Search, X } from 'lucide-react';

const VENDORS = [
  { id: 1, name: 'Royal Palace Venue', category: 'Venue', location: 'Mumbai', rating: 4.9, price: '₹ 2.5L+', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600', verified: true },
  { id: 2, name: 'Glamour Makeup Studio', category: 'Makeup', location: 'Delhi', rating: 4.8, price: '₹ 25k+', img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=600', verified: true },
  { id: 3, name: 'Clicks Photography', category: 'Photography', location: 'Bangalore', rating: 4.7, price: '₹ 50k+', img: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=600', verified: true },
  { id: 4, name: 'Elegance Events', category: 'Planner', location: 'Mumbai', rating: 4.9, price: '₹ 1L+', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600', verified: false },
];

export default function VendorDirectory() {
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setShowRegisterModal(false);
    alert('Your request has been sent to the Admin for approval. We will contact you soon.');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="mobile-text-3xl m-0" style={{ fontSize: '2.5rem' }}>Vendor Directory</h1>
          <p className="text-muted mobile-text-xl mt-2 m-0" style={{ fontSize: '1.1rem' }}>
            Discover and book the best wedding professionals.
          </p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowRegisterModal(true)}
          style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}
        >
          Register as Vendor
        </button>
      </div>

      {/* Search and Filter */}
      <div className="glass-card p-4 flex flex-col md:flex-row gap-4 mb-8">
        <div style={{ flex: 1, position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
          <input type="text" className="input w-full" placeholder="Search vendors by name or service..." style={{ paddingLeft: '2.5rem' }} />
        </div>
        <select className="input md:w-48">
          <option>All Categories</option>
          <option>Venues</option>
          <option>Photography</option>
          <option>Makeup</option>
          <option>Planners</option>
        </select>
        <select className="input md:w-48">
          <option>All Cities</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Bangalore</option>
        </select>
        <button className="btn btn-primary px-8">Search</button>
      </div>

      {/* Vendor Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
        {VENDORS.map(vendor => (
          <div key={vendor.id} className="glass-card overflow-hidden hover-lift" style={{ display: 'flex', flexDirection: 'column', transition: 'transform 0.2s' }}>
            <div style={{ position: 'relative', height: '200px' }}>
              <img src={vendor.img} alt={vendor.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--glass-bg)', backdropFilter: 'blur(4px)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>
                {vendor.category}
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', lineHeight: 1.2 }}>
                  {vendor.name}
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {vendor.verified && <CheckCircle size={18} color="#10b981" />}
                  </div>
                </h3>
              </div>
              
              <div className="flex items-center text-muted text-sm mb-4" style={{ gap: '1rem' }}>
                <span className="flex items-center" style={{ gap: '0.25rem' }}><MapPin size={14} /> {vendor.location}</span>
                <span className="flex items-center" style={{ gap: '0.25rem' }}><Star size={14} fill="#eab308" color="#eab308" /> {vendor.rating}</span>
              </div>
              
              <div className="mt-auto pt-4 flex justify-between items-center" style={{ borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-muted" style={{ fontSize: '0.75rem', marginBottom: '0.125rem' }}>Starting from</span>
                  <span className="font-semibold text-primary">{vendor.price}</span>
                </div>
                <button className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.875rem' }}>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Vendor Registration Modal */}
      {showRegisterModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="glass-card animate-fade-in p-6" style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
            <button 
              onClick={() => setShowRegisterModal(false)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <X size={24} className="text-muted hover:text-primary transition-colors" />
            </button>
            <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem' }}>Partner With Us</h2>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Join our exclusive vendor network and grow your business.</p>
            
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input required type="text" className="input" placeholder="Business Name" />
              <input required type="text" className="input" placeholder="Contact Person" />
              <input required type="email" className="input" placeholder="Business Email" />
              <input required type="tel" className="input" placeholder="Phone Number" />
              <select required className="input">
                <option value="">Select Service Category</option>
                <option value="venue">Venue</option>
                <option value="photography">Photography</option>
                <option value="makeup">Makeup Artist</option>
                <option value="planner">Event Planner</option>
              </select>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.75rem' }}>Submit Request</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
