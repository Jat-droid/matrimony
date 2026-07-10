import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="text-sm" style={{ backgroundColor: '#0f172a', color: '#94a3b8' }}>
      <div className="container py-12 border-b" style={{ borderBottomColor: '#1e293b' }}>
        
        {/* Brand and Intro */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 text-primary font-bold mb-2" style={{ fontSize: '1.5rem' }}>
              <Heart size={28} fill="currentColor" />
              <span>Eternity Matrimony</span>
            </Link>
            <p className="max-w-md">The most trusted matrimony service. Millions of success stories and counting. Find your perfect life partner here.</p>
          </div>
          <div className="flex gap-4">
            <span className="font-semibold text-white">#1 Matchmaking Service</span>
            <span className="text-muted">|</span>
            <span className="font-semibold text-white">100% Verified Profiles</span>
          </div>
        </div>

        {/* Explore By Section */}
        <div className="mb-12">
          <h3 className="text-white font-semibold mb-4 text-lg">Explore Matrimonial Profiles By</h3>
          <p className="leading-relaxed mb-4" style={{ fontSize: '0.85rem' }}>
            <span className="font-medium text-white">Demographics: </span>
            <a href="#" className="hover:text-primary transition-colors">Mother Tongue</a> • <a href="#" className="hover:text-primary transition-colors">Religion</a> • <a href="#" className="hover:text-primary transition-colors">Caste</a> • <a href="#" className="hover:text-primary transition-colors">City</a> • <a href="#" className="hover:text-primary transition-colors">State</a> • <a href="#" className="hover:text-primary transition-colors">Country</a> • <a href="#" className="hover:text-primary transition-colors">Marital Status</a>
          </p>
          <p className="leading-relaxed mb-4" style={{ fontSize: '0.85rem' }}>
            <span className="font-medium text-white">Profession & Special: </span>
            <a href="#" className="hover:text-primary transition-colors">NRI</a> • <a href="#" className="hover:text-primary transition-colors">Elite</a> • <a href="#" className="hover:text-primary transition-colors">IIT/IIM</a> • <a href="#" className="hover:text-primary transition-colors">IAS/IPS</a> • <a href="#" className="hover:text-primary transition-colors">Industrialist</a> • <a href="#" className="hover:text-primary transition-colors">Doctors</a>
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4" style={{ fontSize: '0.8rem' }}>
            <a href="#" className="hover:text-primary transition-colors">Marathi Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Tamil Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Telugu Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Bengali Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Malayalam Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Oriya Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Kannada Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Sindhi Matrimony</a>
            <a href="#" className="hover:text-primary transition-colors">Punjabi Matrimony</a>
            <a href="#" className="text-white hover:text-primary transition-colors font-medium">More Mothertongues &rarr;</a>
          </div>
        </div>

        <hr style={{ borderColor: '#1e293b', margin: '2rem 0' }} />

        {/* Links Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          <div>
            <h4 className="text-white font-semibold mb-4">Need Help?</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/login" className="hover:text-primary transition-colors">Member Login</Link></li>
              <li><Link href="/register" className="hover:text-primary transition-colors">Sign Up</Link></li>
              <li><Link href="/search" className="hover:text-primary transition-colors">Partner Search</Link></li>
              <li><Link href="/memberships" className="hover:text-primary transition-colors">Premium Memberships</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">How to Use Platform</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Customer Support</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Site Map</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Eternity Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Awards & Recognition</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Marriage Biodata Maker</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Privacy & You</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Be Safe Online</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Report Misuse</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">More Services</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="hover:text-primary transition-colors">VIP Matchmaking</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Eternity Centres</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Elite Matrimony</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Astro & Horoscope</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Chat with Astrologers</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; 2026 Eternity Matrimony. All rights reserved.</p>
        <p>Passionately built for finding forever.</p>
      </div>
    </footer>
  );
}
