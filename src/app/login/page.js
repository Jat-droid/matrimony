import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4" style={{ backgroundColor: 'var(--surface-alt)' }}>
      <div className="glass-card p-8" style={{ width: '100%', maxWidth: '400px', background: 'var(--background)' }}>
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2 text-primary font-bold mb-6" style={{ fontSize: '1.5rem' }}>
            <Heart size={28} fill="currentColor" />
            <span>Eternity Matrimony</span>
          </Link>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p className="text-muted text-center">Enter your credentials to access your account.</p>
        </div>

        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-muted">Email or Phone</label>
            <input type="text" className="input" placeholder="Enter your email or phone" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-muted">Password</label>
            <input type="password" className="input" placeholder="••••••••" />
          </div>
          
          <div className="flex justify-between items-center text-sm my-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" /> <span className="text-muted">Remember me</span>
            </label>
            <a href="#" className="text-primary hover:underline">Forgot Password?</a>
          </div>

          <Link href="/" className="btn btn-primary w-full py-3 mt-2 text-lg">
            Login
          </Link>
        </form>

        <p className="text-center mt-6 text-muted">
          Don&apos;t have an account? <Link href="/register" className="text-primary font-semibold hover:underline">Sign up free</Link>
        </p>
      </div>
    </div>
  );
}
