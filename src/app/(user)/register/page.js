'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, UploadCloud, User, Image as ImageIcon, Heart, ArrowRight, ArrowLeft } from 'lucide-react';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = (e) => {
    e?.preventDefault();
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(true);
    }, 1500);
  };

  if (isComplete) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
        <div className="glass-card p-8 text-center" style={{ maxWidth: '500px', width: '100%' }}>
          <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Profile Submitted!</h2>
          <p className="text-muted" style={{ marginBottom: '2rem', lineHeight: 1.6 }}>
            Your matrimony profile has been successfully created. As part of our premium security measures, all new profiles require <strong>Admin Verification</strong> before activation.
          </p>
          <div style={{ padding: '1rem', backgroundColor: 'var(--surface-alt)', borderRadius: '0.5rem', marginBottom: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>You will receive an email once your profile is verified and active.</p>
          </div>
          <Link href="/" className="btn btn-primary" style={{ display: 'inline-block', padding: '0.75rem 2rem' }}>
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '3rem 1rem', minHeight: 'calc(100vh - 80px)', backgroundColor: 'var(--surface-alt)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Progress Tracker */}
        <div className="mb-8" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', backgroundColor: 'var(--border)', zIndex: 0, transform: 'translateY(-50%)' }}></div>
          {[
            { num: 1, label: 'Account' },
            { num: 2, label: 'Personal' },
            { num: 3, label: 'Media' },
            { num: 4, label: 'Preferences' }
          ].map(s => (
            <div key={s.num} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '50%', 
                backgroundColor: step >= s.num ? 'var(--primary)' : 'var(--surface)', 
                border: step >= s.num ? '2px solid var(--primary)' : '2px solid var(--border)',
                color: step >= s.num ? 'white' : 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
              }}>
                {step > s.num ? <CheckCircle size={16} /> : s.num}
              </div>
              <span className="md:block hidden" style={{ fontSize: '0.75rem', fontWeight: 600, color: step >= s.num ? 'var(--primary)' : 'var(--text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="glass-card" style={{ overflow: 'hidden' }}>
          
          {/* Step 1: Account Setup */}
          {step === 1 && (
            <form onSubmit={handleNext}>
              <div className="p-6 md:p-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={24} color="var(--primary)"/> Account Setup</h2>
                <p className="text-muted m-0">Create your secure matrimony account.</p>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">First Name</label>
                    <input required type="text" className="input w-full" placeholder="First Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last Name</label>
                    <input required type="text" className="input w-full" placeholder="Last Name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address</label>
                  <input required type="email" className="input w-full" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Mobile Number (OTP Verification)</label>
                  <div className="flex gap-2">
                    <input required type="tel" className="input flex-1" placeholder="+91 98765 43210" />
                    <button type="button" className="btn btn-outline" onClick={() => alert('OTP Sent!')}>Send OTP</button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input required type="password" className="input w-full" placeholder="••••••••" />
                </div>
              </div>
              <div className="p-4 md:p-6 bg-surface-alt flex justify-end" style={{ borderTop: '1px solid var(--border)' }}>
                <button type="submit" className="btn btn-primary flex items-center gap-2">Continue <ArrowRight size={18} /></button>
              </div>
            </form>
          )}

          {/* Step 2: Personal Information */}
          {step === 2 && (
            <form onSubmit={handleNext}>
              <div className="p-6 md:p-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={24} color="var(--primary)"/> Personal Information</h2>
                <p className="text-muted m-0">Tell us a bit about yourself.</p>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Date of Birth</label>
                    <input required type="date" className="input w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Gender</label>
                    <select required className="input w-full">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Religion</label>
                    <select required className="input w-full">
                      <option value="">Select Religion</option>
                      <option value="hindu">Hindu</option>
                      <option value="muslim">Muslim</option>
                      <option value="christian">Christian</option>
                      <option value="sikh">Sikh</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Caste / Community</label>
                    <input required type="text" className="input w-full" placeholder="E.g. Brahmin, Rajput, etc." />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Highest Education</label>
                    <input required type="text" className="input w-full" placeholder="E.g. Master's Degree" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Profession</label>
                    <input required type="text" className="input w-full" placeholder="E.g. Software Engineer" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Current City / Location</label>
                  <input required type="text" className="input w-full" placeholder="E.g. Mumbai, India" />
                </div>
              </div>
              <div className="p-4 md:p-6 bg-surface-alt flex justify-between" style={{ borderTop: '1px solid var(--border)' }}>
                <button type="button" onClick={handleBack} className="btn btn-outline flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button type="submit" className="btn btn-primary flex items-center gap-2">Continue <ArrowRight size={18} /></button>
              </div>
            </form>
          )}

          {/* Step 3: Media Uploads */}
          {step === 3 && (
            <form onSubmit={handleNext}>
              <div className="p-6 md:p-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ImageIcon size={24} color="var(--primary)"/> Profile Media</h2>
                <p className="text-muted m-0">Upload high-quality photos to make your profile stand out.</p>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-6">
                
                {/* Profile Photo */}
                <div>
                  <label className="block text-sm font-medium mb-2">Profile Photo (Required)</label>
                  <div style={{ border: '2px dashed var(--border)', borderRadius: '0.5rem', padding: '2rem', textAlign: 'center', backgroundColor: 'var(--surface)' }}>
                    <UploadCloud size={32} color="var(--primary)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p className="font-medium m-0">Click to upload your best photo</p>
                    <p className="text-muted text-sm mt-1">JPG, PNG (Max 5MB)</p>
                  </div>
                </div>

                {/* Cover Photo */}
                <div>
                  <label className="block text-sm font-medium mb-2">Cover Photo (Optional)</label>
                  <div style={{ border: '2px dashed var(--border)', borderRadius: '0.5rem', padding: '2rem', textAlign: 'center', backgroundColor: 'var(--surface)' }}>
                    <ImageIcon size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p className="font-medium m-0">Upload a background cover</p>
                  </div>
                </div>

                {/* Gallery */}
                <div>
                  <label className="block text-sm font-medium mb-2">Gallery Images (Up to 5)</label>
                  <div style={{ border: '2px dashed var(--border)', borderRadius: '0.5rem', padding: '2rem', textAlign: 'center', backgroundColor: 'var(--surface)' }}>
                    <UploadCloud size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p className="font-medium m-0">Upload additional photos</p>
                  </div>
                </div>

              </div>
              <div className="p-4 md:p-6 bg-surface-alt flex justify-between" style={{ borderTop: '1px solid var(--border)' }}>
                <button type="button" onClick={handleBack} className="btn btn-outline flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button type="submit" className="btn btn-primary flex items-center gap-2">Continue <ArrowRight size={18} /></button>
              </div>
            </form>
          )}

          {/* Step 4: Bio & Preferences */}
          {step === 4 && (
            <form onSubmit={handleSubmit}>
              <div className="p-6 md:p-8" style={{ borderBottom: '1px solid var(--border)' }}>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Heart size={24} color="var(--primary)"/> Bio & Preferences</h2>
                <p className="text-muted m-0">Tell matches about yourself and what you are looking for.</p>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-6">
                
                <div>
                  <label className="block text-sm font-medium mb-2">Bio Description</label>
                  <textarea required className="input w-full" rows="4" placeholder="Write a brief description about your personality, hobbies, and family background..."></textarea>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: 600 }}>Partner Preferences</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Age Range</label>
                      <div className="flex items-center gap-2">
                        <input required type="number" className="input w-full" placeholder="Min" />
                        <span>to</span>
                        <input required type="number" className="input w-full" placeholder="Max" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Preferred Religion</label>
                      <select required className="input w-full">
                        <option value="any">Any / Doesn't Matter</option>
                        <option value="same">Same as mine</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Preferred Location</label>
                      <input type="text" className="input w-full" placeholder="City or 'Any'" />
                    </div>
                  </div>
                </div>

              </div>
              <div className="p-4 md:p-6 bg-surface-alt flex justify-between" style={{ borderTop: '1px solid var(--border)' }}>
                <button type="button" onClick={handleBack} className="btn btn-outline flex items-center gap-2" disabled={isSubmitting}><ArrowLeft size={18} /> Back</button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Complete Profile'}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
