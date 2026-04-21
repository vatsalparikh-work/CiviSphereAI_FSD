import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { HiUser, HiMail, HiPhone, HiLocationMarker, HiMoon, HiSun, HiBell, HiShieldCheck, HiSave } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [profile, setProfile] = useState({
    name:     user?.name     || '',
    email:    user?.email    || '',
    phone:    user?.phone    || '',
    city:     user?.location?.city    || '',
    pincode:  user?.location?.pincode || '',
    address:  user?.location?.address || '',
    bio:      user?.bio      || '',
  });

  const [notifications, setNotifications] = useState({
    donations:    true,
    requests:     true,
    disasters:    true,
    achievements: true,
    newsletters:  false,
  });

  const [privacy, setPrivacy] = useState({
    showTrustScore: true,
    showDonations:  true,
    allowMatching:  true,
  });

  const handleSaveProfile = () => {
    updateUser({
      name: profile.name,
      phone: profile.phone,
      bio: profile.bio,
      location: { city: profile.city, pincode: profile.pincode, address: profile.address },
    });
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">⚙️ Settings</h1>
        <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">Manage your profile, preferences, and privacy</p>
      </div>

      {/* Profile Section */}
      <GlassCard hover={false}>
        <h2 className="text-[16px] font-bold text-[var(--color-on-surface)] mb-5 flex items-center gap-2">
          <HiUser className="text-[var(--color-primary)]" /> Profile Information
        </h2>

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--color-primary-container)] to-[var(--color-tertiary)] flex items-center justify-center text-white text-3xl font-black shadow-[0_0_24px_rgba(77,142,255,0.35)]">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-[var(--color-on-surface)] font-semibold">{user?.name || 'User'}</p>
            <p className="text-[var(--color-on-surface-variant)] text-[12px] capitalize">{user?.role || 'resident'} · Trust {user?.trustScore || 50}%</p>
            <p className="text-[var(--color-primary)] text-[11px] mt-1 font-bold">Level {user?.level || 1} · {user?.points || 0} XP</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Full Name"     icon={<HiUser />}         value={profile.name}    onChange={e => setProfile({ ...profile, name: e.target.value })} />
          <Input label="Email Address" icon={<HiMail />}         value={profile.email}   onChange={e => setProfile({ ...profile, email: e.target.value })} type="email" />
          <Input label="Phone Number"  icon={<HiPhone />}        value={profile.phone}   onChange={e => setProfile({ ...profile, phone: e.target.value })} type="tel" />
          <Input label="City"          icon={<HiLocationMarker />} value={profile.city}  onChange={e => setProfile({ ...profile, city: e.target.value })} />
          <Input label="Pincode"       value={profile.pincode}   onChange={e => setProfile({ ...profile, pincode: e.target.value })} />
          <Input label="Address"       value={profile.address}   onChange={e => setProfile({ ...profile, address: e.target.value })} />
        </div>

        <div className="mt-5 space-y-2">
          <label className="block label-text text-[12px] font-medium uppercase tracking-wider">Bio</label>
          <textarea
            rows={2}
            value={profile.bio}
            onChange={e => setProfile({ ...profile, bio: e.target.value })}
            placeholder="Tell the community about your civic interests..."
            className="w-full glass-input rounded-xl px-4 py-2.5 text-[13px] resize-none"
          />
        </div>

        <div className="flex justify-end mt-5">
          <Button onClick={handleSaveProfile} icon={<HiSave />}>Save Profile</Button>
        </div>
      </GlassCard>

      {/* Appearance */}
      <GlassCard hover={false}>
        <h2 className="text-[16px] font-bold text-[var(--color-on-surface)] mb-5 flex items-center gap-2">
          {isDark ? <HiMoon className="text-[var(--color-tertiary)]" /> : <HiSun className="text-[var(--color-warning)]" />}
          Appearance
        </h2>
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[var(--color-surface-container-high)]">
          <div>
            <p className="text-[var(--color-on-surface)] font-semibold text-[14px]">{isDark ? 'Dark Mode' : 'Light Mode'}</p>
            <p className="text-[var(--color-on-surface-variant)] text-[12px] mt-0.5">
              {isDark ? 'Premium dark glassmorphism theme' : 'Clean light professional theme'}
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-all duration-300 ${isDark ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-outline)]'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white transition-transform duration-300 flex items-center justify-center shadow-sm ${isDark ? 'translate-x-7' : 'translate-x-0'}`}>
              {isDark ? <HiMoon size={12} className="text-[var(--color-primary)]" /> : <HiSun size={12} className="text-[var(--color-warning)]" />}
            </span>
          </button>
        </div>
      </GlassCard>

      {/* Notifications */}
      <GlassCard hover={false}>
        <h2 className="text-[16px] font-bold text-[var(--color-on-surface)] mb-5 flex items-center gap-2">
          <HiBell className="text-[var(--color-primary)]" /> Notification Preferences
        </h2>
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--color-surface-container-high)] transition-colors">
              <div>
                <p className="text-[var(--color-on-surface)] text-[13px] capitalize font-medium">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p className="text-[var(--color-on-surface-variant)] text-[11px]">
                  {key === 'donations'    ? 'When a donation matches your request'  :
                   key === 'requests'    ? 'New help requests in your area'         :
                   key === 'disasters'   ? 'Emergency alerts and disaster updates'  :
                   key === 'achievements'? 'Badge earned and level-up notifications':
                   'Monthly newsletters and updates'}
                </p>
              </div>
              <button
                onClick={() => setNotifications(prev => ({ ...prev, [key]: !val }))}
                className={`relative w-10 h-5.5 rounded-full transition-all duration-200 h-6 ${val ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-outline-variant)]'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow-sm ${val ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Button size="sm" onClick={() => toast.success('Notification settings saved!')}>Save Preferences</Button>
        </div>
      </GlassCard>

      {/* Privacy */}
      <GlassCard hover={false}>
        <h2 className="text-[16px] font-bold text-[var(--color-on-surface)] mb-5 flex items-center gap-2">
          <HiShieldCheck className="text-[var(--color-success)]" /> Privacy Settings
        </h2>
        <div className="space-y-3">
          {Object.entries(privacy).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--color-surface-container-high)] transition-colors">
              <div>
                <p className="text-[var(--color-on-surface)] text-[13px] capitalize font-medium">
                  {key === 'showTrustScore' ? 'Show Trust Score Publicly' :
                   key === 'showDonations'  ? 'Show Donation History Publicly':
                   'Allow AI Matching'}
                </p>
                <p className="text-[var(--color-on-surface-variant)] text-[11px]">
                  {key === 'showTrustScore' ? 'Other users can see your trust score'  :
                   key === 'showDonations'  ? 'Your donations appear on leaderboard'  :
                   'CiviBot AI can match your requests with donors'}
                </p>
              </div>
              <button
                onClick={() => setPrivacy(prev => ({ ...prev, [key]: !val }))}
                className={`relative w-10 h-6 rounded-full transition-all duration-200 ${val ? 'bg-[var(--color-success)]' : 'bg-[var(--color-outline-variant)]'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow-sm ${val ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Button size="sm" variant="success" onClick={() => toast.success('Privacy settings saved!')}>Save Privacy</Button>
        </div>
      </GlassCard>

      {/* Danger Zone */}
      <GlassCard hover={false} className="border border-[var(--color-error)]/20">
        <h2 className="text-[16px] font-bold text-[var(--color-error)] mb-3">⚠️ Danger Zone</h2>
        <p className="text-[var(--color-on-surface-variant)] text-[13px] mb-4">
          Deleting your account is permanent and cannot be undone. All your data, receipts, and trust scores will be erased.
        </p>
        <Button
          variant="danger"
          size="sm"
          onClick={() => toast.error('Account deletion requires email confirmation — check your inbox.')}
        >
          Delete Account
        </Button>
      </GlassCard>
    </div>
  );
}
