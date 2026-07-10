'use client';
import { useState, useRef } from 'react';
import { Heart, ChevronRight, ChevronLeft, CheckCircle, MapPin, Users, Info, Lock } from 'lucide-react';
import Link from 'next/link';

const PROFILES = [
  { id: 1, name: 'Anjali Sharma', age: 26, location: 'Mumbai', profession: 'Software Engineer', religion: 'Hindu', caste: 'Brahmin', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400', category: 'Premium' },
  { id: 2, name: 'Rahul Verma', age: 29, location: 'Delhi', profession: 'Business Owner', religion: 'Hindu', caste: 'Rajput', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400', category: 'Verified' },
  { id: 3, name: 'Priya Patel', age: 25, location: 'Ahmedabad', profession: 'Doctor', religion: 'Hindu', caste: 'Patel', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400', category: 'Premium' },
  { id: 4, name: 'Vikram Singh', age: 31, location: 'Bangalore', profession: 'Architect', religion: 'Sikh', caste: 'Jat', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400', category: 'Verified' },
  { id: 5, name: 'Neha Gupta', age: 27, location: 'Pune', profession: 'Marketing Manager', religion: 'Hindu', caste: 'Bania', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400', category: 'Verified' },
  { id: 6, name: 'Aarav Kumar', age: 30, location: 'Hyderabad', profession: 'Data Scientist', religion: 'Hindu', caste: 'Yadav', img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400', category: 'Premium' }
];

const VENDORS = [
  { id: 1, name: 'Royal Palace Venue', category: 'Venue', location: 'Mumbai', rating: 4.9, img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400' },
  { id: 2, name: 'Clicks Photography', category: 'Photography', location: 'Delhi', rating: 4.8, img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Elegance Makeup', category: 'Makeup', location: 'Bangalore', rating: 4.7, img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Dream Events Planner', category: 'Planner', location: 'Pune', rating: 5.0, img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=400' },
  { id: 5, name: 'Golden Catering', category: 'Catering', location: 'Hyderabad', rating: 4.6, img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400' }
];

export default function UserHome() {
  const [likedProfiles, setLikedProfiles] = useState(new Set());
  const [interestedProfiles, setInterestedProfiles] = useState(new Set());
  const profileScrollRef = useRef(null);
  const vendorScrollRef = useRef(null);

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 350;
      ref.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const toggleLike = (id) => {
    const newLikes = new Set(likedProfiles);
    if (newLikes.has(id)) newLikes.delete(id);
    else newLikes.add(id);
    setLikedProfiles(newLikes);
  };

  const toggleInterest = (id) => {
    const newInterests = new Set(interestedProfiles);
    if (newInterests.has(id)) newInterests.delete(id);
    else newInterests.add(id);
    setInterestedProfiles(newInterests);
  };

  return (
    <div className="animate-fade-in" style={{ overflowX: 'hidden', width: '100%' }}>
      
      {/* Massive Hero Section with Happy Couple Background */}
      <section style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 75px)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
        {/* Background Image */}
        <div 
          style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            backgroundImage: 'url("https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1920")', 
            backgroundSize: 'cover', backgroundPosition: 'center 15%',
            opacity: 0.6,
            zIndex: 0
          }} 
        />
        {/* Gradient Overlay for Text Readability */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)', zIndex: 1 }} />

        <div className="container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5rem 1.5rem', textAlign: 'center' }}>
          
          {/* Hero Text */}
          <div style={{ maxWidth: '800px' }}>
            <h1 className="mobile-text-4xl animate-fade-in" style={{ fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem', textShadow: '0 4px 12px rgba(0,0,0,0.3)', color: '#ffffff' }}>
              Choose Your <span style={{ color: 'var(--primary)' }}>Forever</span>
            </h1>
            <p className="mobile-text-xl animate-fade-in" style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)', color: '#e2e8f0', animationDelay: '0.2s' }}>
              Find love on your terms with millions of verified profiles.
            </p>
          </div>

        </div>
      </section>

      {/* Trust Badges Strip */}
      <div style={{ backgroundColor: '#ffffff', padding: '1.5rem 0', borderBottom: '1px solid var(--border)', borderTop: '1px solid var(--border)' }}>
        <div className="container flex flex-col md:flex-row justify-center md:justify-around items-center gap-6 text-sm md:text-base font-semibold" style={{ color: '#334155' }}>
          <div className="flex items-center gap-2"><CheckCircle size={22} color="var(--primary)" /> 100% Screened Profiles</div>
          <div className="flex items-center gap-2"><CheckCircle size={22} color="var(--primary)" /> Control over Privacy</div>
          <div className="flex items-center gap-2"><CheckCircle size={22} color="var(--primary)" /> Verified Contact Details</div>
        </div>
      </div>

      {/* Featured Profiles Feed (Horizontal Scroll) */}
      <section className="py-16" style={{ backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 text-center md:text-left">
            <div>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>Featured Profiles</h2>
              <p className="text-muted mt-2" style={{ fontSize: '1.1rem' }}>Meet our premium members looking for their perfect match.</p>
            </div>
            <Link href="/search" className="btn btn-outline flex items-center gap-2">
              View All Profiles <ChevronRight size={18} />
            </Link>
          </div>
          
          {/* Horizontal Scroll Container */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => scrollContainer(profileScrollRef, 'left')} className="glass-card hover-lift" style={{ position: 'absolute', left: '-1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
              <ChevronLeft size={24} color="var(--primary)" />
            </button>
            <button onClick={() => scrollContainer(profileScrollRef, 'right')} className="glass-card hover-lift" style={{ position: 'absolute', right: '-1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
              <ChevronRight size={24} color="var(--primary)" />
            </button>
            <div ref={profileScrollRef} className="pb-4" style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none', padding: '1rem 0 2rem 0' }}>
            {PROFILES.map(profile => (
              <div key={profile.id} className="glass-card" style={{ minWidth: '320px', maxWidth: '320px', flex: '0 0 auto', scrollSnapAlign: 'start', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative' }}>
                  <img src={profile.img} alt={profile.name} style={{ width: '100%', height: '360px', objectFit: 'cover' }} />
                  {/* Premium Badge Overlay */}
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600, display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                    <CheckCircle size={14} color={profile.category === 'Premium' ? '#f59e0b' : '#10b981'} />
                    {profile.category}
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{profile.name}</h3>
                    <div className="text-muted text-sm flex flex-col gap-1 mb-4">
                      <div className="flex items-center gap-2"><Info size={14} /> {profile.age} yrs • {profile.religion}, {profile.caste}</div>
                      <div className="flex items-center gap-2"><MapPin size={14} /> {profile.location}</div>
                      <div className="flex items-center gap-2"><Users size={14} /> {profile.profession}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 mt-auto">
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.5rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#64748b', borderColor: '#e2e8f0', backgroundColor: '#f8fafc' }}
                      onClick={() => alert('Premium Feature: Your profile must be verified by an Admin before you can view contact details.')}
                    >
                      <Lock size={14} /> View Contact
                    </button>
                    <div className="flex gap-2">
                      <button 
                        className={`btn ${interestedProfiles.has(profile.id) ? 'btn-primary' : 'btn-outline'}`}
                        style={{ flex: 1, fontSize: '0.9rem', padding: '0.5rem' }}
                        onClick={() => toggleInterest(profile.id)}
                      >
                        {interestedProfiles.has(profile.id) ? 'Interest Sent' : 'Send Interest'}
                      </button>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '0.5rem', color: likedProfiles.has(profile.id) ? 'var(--primary)' : 'inherit', borderColor: likedProfiles.has(profile.id) ? 'var(--primary)' : 'var(--border)' }} 
                        aria-label="Like"
                        onClick={() => toggleLike(profile.id)}
                      >
                         <Heart size={20} fill={likedProfiles.has(profile.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Vendor Marketplace Feed (Horizontal Scroll) */}
      <section className="py-16" style={{ backgroundColor: 'var(--surface-alt)' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 text-center md:text-left">
            <div>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>Wedding Vendor Marketplace</h2>
              <p className="text-muted mt-2" style={{ fontSize: '1.1rem' }}>Top-rated professionals for your perfect day.</p>
            </div>
            <Link href="/vendors" className="text-primary font-semibold hover:underline flex items-center gap-1">
              Explore All Vendors <ChevronRight size={18} />
            </Link>
          </div>

          {/* Horizontal Scroll Container */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => scrollContainer(vendorScrollRef, 'left')} className="glass-card hover-lift" style={{ position: 'absolute', left: '-1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
              <ChevronLeft size={24} color="var(--primary)" />
            </button>
            <button onClick={() => scrollContainer(vendorScrollRef, 'right')} className="glass-card hover-lift" style={{ position: 'absolute', right: '-1rem', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '40px', height: '40px', borderRadius: '50%', background: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
              <ChevronRight size={24} color="var(--primary)" />
            </button>
            <div ref={vendorScrollRef} className="pb-4" style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none', padding: '1rem 0' }}>
            {VENDORS.map(vendor => (
              <div key={vendor.id} className="glass-card" style={{ minWidth: '280px', maxWidth: '280px', flex: '0 0 auto', scrollSnapAlign: 'start', overflow: 'hidden' }}>
                <img src={vendor.img} alt={vendor.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.2 }}>{vendor.name}</h3>
                  </div>
                  <p className="text-primary text-sm font-semibold mb-2">{vendor.category}</p>
                  <div className="flex justify-between items-center text-muted text-sm" style={{ gap: '1rem' }}>
                    <span className="flex items-center" style={{ gap: '0.25rem' }}><MapPin size={14} /> {vendor.location}</span>
                    <span className="flex items-center font-semibold text-slate-700" style={{ gap: '0.25rem', color: 'var(--text-main)' }}>
                      ⭐ {vendor.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

    </div>
  );
}
