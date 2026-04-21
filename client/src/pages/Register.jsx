import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Select } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { HiUser, HiMail, HiPhone, HiLockClosed, HiArrowRight, HiSparkles } from 'react-icons/hi';
import toast from 'react-hot-toast';

const roles = [
  { value: 'resident', label: '🏠 Resident / User' },
  { value: 'volunteer', label: '🤝 Volunteer' },
  { value: 'ngo', label: '🏢 NGO / Non-Profit' },
  { value: 'csr', label: '🏢 CSR Partner' },
];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', role: 'resident' });
  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [demoData, setDemoData] = useState(null); // stores the simulated backend response if in demo mode
  
  const { register, verifyEmail } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      const res = await register(form);
      if (res.isDemo) setDemoData(res);
      // In demo mode, it sends back the OTP
      toast.success(res.otp ? `OTP sent: ${res.otp}` : 'Account process started. Check your email for OTP!');
      setShowOtpModal(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 6) return toast.error('Please enter valid 6-digit OTP');
    setLoading(true);
    try {
      await verifyEmail(form.email, otp, demoData);
      toast.success('Email Verified & Logged In! 🎉');
      setShowOtpModal(false);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid OTP');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] relative overflow-hidden py-12">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:48px_48px] opacity-50" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[var(--color-primary-dim)] opacity-[0.05] rounded-full blur-[140px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-[var(--color-tertiary-dim)] opacity-[0.05] rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] mx-4 relative z-10 card-level-2 p-8 my-8"
      >
        <div className="text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-intelligence flex items-center justify-center mx-auto mb-5 shadow-[0_0_24px_rgba(77,142,255,0.4)]">
            <HiSparkles className="text-white text-[22px]" />
          </div>
          <h1 className="text-2xl font-black text-[var(--color-on-surface)] tracking-tighter">Join CiviSphere AI</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[14px] mt-2 font-medium">Start making an impact in your community</p>
        </div>

        {/* Google OAuth */}
        <button
          type="button"
          onClick={() => toast('Google OAuth coming soon!', { icon: 'ℹ️' })}
          className="w-full mb-5 flex items-center justify-center gap-3 px-4 py-3 rounded-2xl border border-[var(--color-outline-variant)] hover:bg-[var(--color-surface-variant)] transition-colors text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] font-medium text-[14px]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/><path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z"/></svg>
          Sign up with Google
        </button>
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-[var(--color-outline-variant)]" />
          <span className="text-[11px] text-[var(--color-on-surface-variant)] font-medium uppercase tracking-widest">or</span>
          <div className="flex-1 h-px bg-[var(--color-outline-variant)]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="Full Name" placeholder="Your name" icon={<HiUser />}
            value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" placeholder="you@example.com" icon={<HiMail />}
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" type="tel" placeholder="+91 XXXXXXXXXX" icon={<HiPhone />}
            value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <Select label="I want to join as" options={roles}
            value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Password" type="password" placeholder="Min 6 chars" icon={<HiLockClosed />}
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            <Input label="Confirm Pass" type="password" placeholder="Confirm" icon={<HiLockClosed />}
              value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required />
          </div>

          <Button type="submit" loading={loading} className="w-full mt-5" size="lg" icon={<HiArrowRight />}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-[var(--color-on-surface-variant)] text-[13px] font-medium mt-8">
          Already on CiviSphere?{' '}<Link to="/login" className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-bold transition-colors">Sign In</Link>
        </p>
      </motion.div>

      {/* OTP Verification Modal */}
      <Modal isOpen={showOtpModal} onClose={() => {}} title="Verify Your Email" size="sm">
        <form onSubmit={handleVerify} className="space-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center mx-auto mb-2 border border-[var(--color-primary)]/20 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.2)]">
            <HiMail className="text-[var(--color-primary)] text-3xl" />
          </div>
          <p className="text-[13px] text-[var(--color-on-surface-variant)]">
            We've sent a 6-digit verification code to <br />
            <strong className="text-[var(--color-on-surface)]">{form.email}</strong>
          </p>
          <div className="mx-auto max-w-[200px] mt-4">
             <Input 
                placeholder="000000" 
                value={otp} 
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="text-center tracking-[0.5em] font-mono text-xl !px-1"
                required
             />
          </div>
          <div className="pt-4 flex flex-col gap-2">
            <Button type="submit" loading={loading} className="w-full">
              Verify Account
            </Button>
            <Button variant="ghost" type="button" onClick={() => setShowOtpModal(false)}>
              Cancel Setup
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
