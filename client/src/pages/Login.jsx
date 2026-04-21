import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { HiMail, HiLockClosed, HiArrowRight, HiSparkles } from 'react-icons/hi';
import toast from 'react-hot-toast';

const demoAccounts = [
  { role: 'Admin',     email: 'admin@civisphere.ai',    color: 'text-[var(--color-tertiary)]' },
  { role: 'Resident',  email: 'priya@example.com',      color: 'text-[var(--color-primary)]' },
  { role: 'Volunteer', email: 'rahul@example.com',      color: 'text-[var(--color-success)]' },
  { role: 'NGO',       email: 'ngo@helpindia.org',      color: 'text-[var(--color-warning)]' },
];

export default function Login() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill in all fields'); return; }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back to CiviSphere AI! 🌐');
      navigate('/dashboard');
    } catch {
      toast.error('Sign in failed. Using demo mode.');
      navigate('/dashboard');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] relative overflow-hidden">
      {/* BG effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:52px_52px]" />
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-[var(--color-primary-dim)] opacity-[0.06] rounded-full blur-[160px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[380px] h-[380px] bg-[var(--color-secondary)] opacity-[0.05] rounded-full blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
        animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px] mx-4 relative z-10 card-level-2 p-8"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-intelligence flex items-center justify-center mx-auto mb-5 shadow-[0_0_24px_rgba(77,142,255,0.4)]">
            <HiSparkles className="text-white text-[22px]" />
          </div>
          <h1 className="text-2xl font-black text-[var(--color-on-surface)] tracking-tighter">Welcome back</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[14px] mt-2 font-medium">Sign in to CiviSphere AI</p>
        </div>

        {/* Google OAuth placeholder */}
        <button
          type="button"
          onClick={() => toast('Google OAuth coming soon — use demo accounts below', { icon: 'ℹ️' })}
          className="w-full mb-6 flex items-center justify-center gap-3 px-4 py-3 rounded-2xl border border-[var(--color-outline-variant)] hover:bg-[var(--color-surface-variant)] transition-colors text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] font-medium text-[14px]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
            <path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"/>
            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-[var(--color-outline-variant)]" />
          <span className="text-[11px] text-[var(--color-on-surface-variant)] font-medium uppercase tracking-widest">or</span>
          <div className="flex-1 h-px bg-[var(--color-outline-variant)]" />
        </div>

        {/* Demo Credentials */}
        <div className="mb-7 p-4 rounded-2xl ethereal-glass">
          <p className="label-text text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-widest mb-3">
            Demo Accounts · password: <span className="font-mono">demo123</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map(a => (
              <button
                key={a.role}
                onClick={() => setForm({ email: a.email, password: 'demo123' })}
                className="text-left px-3 py-2 rounded-xl hover:bg-[var(--color-surface-variant)] transition-colors"
              >
                <span className={`label-text text-[10px] uppercase font-bold ${a.color}`}>{a.role}</span>
                <p className="text-[11px] font-medium text-[var(--color-on-surface)] truncate w-full">{a.email}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input label="Email Address" type="email" placeholder="you@example.com" icon={<HiMail />}
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <Input label="Password" type="password" placeholder="••••••••" icon={<HiLockClosed />}
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 label-text text-[var(--color-on-surface-variant)] cursor-pointer text-[11px] font-bold uppercase tracking-wide">
              <input type="checkbox" className="rounded accent-[var(--color-primary)] w-3.5 h-3.5" /> Remember me
            </label>
            <a href="#" className="label-text text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-bold transition-colors text-[11px] uppercase tracking-wide">
              Forgot Password?
            </a>
          </div>

          <Button type="submit" loading={loading} className="w-full mt-2" size="lg" icon={<HiArrowRight />}>
            Sign In
          </Button>
        </form>

        <p className="text-center text-[var(--color-on-surface-variant)] text-[13px] font-medium mt-7">
          No account?{' '}
          <Link to="/register" className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-bold transition-colors">
            Create Account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
