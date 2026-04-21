import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { HiMenuAlt2, HiBell, HiSearch, HiMoon, HiSun, HiLogout, HiUser, HiDocumentText, HiCog, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const mockNotifications = [
  { id: 1, text: 'Your donation was matched with a request nearby', time: '2m ago', unread: true,  icon: '🎁' },
  { id: 2, text: 'CiviBot: New disaster alert in your area',          time: '18m ago', unread: true,  icon: '🚨' },
  { id: 3, text: 'Trust score updated: +5 points',                    time: '1h ago', unread: false, icon: '⭐' },
];

export default function Topbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const { theme, isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [showNotif,   setShowNotif]   = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [search,      setSearch]      = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const notifRef   = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current   && !notifRef.current.contains(e.target))   setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;
  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, unread: false })));

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <header className="h-[64px] sticky top-0 z-40 ethereal-glass border-b border-[var(--color-outline-variant)]">
      <div className="h-full px-4 lg:px-6 flex items-center gap-3">

        {/* Mobile menu toggle */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2.5 rounded-xl hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] transition-colors"
        >
          <HiMenuAlt2 size={22} />
        </button>

        {/* Global Search */}
        <div className={`relative flex-1 max-w-md transition-all duration-300 ${searchFocused ? 'max-w-lg' : ''}`}>
          <HiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-outline-variant)] group-focus-within:text-[var(--color-primary)] transition-colors"
            size={16}
          />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => { setSearchFocused(false); }}
            placeholder="Search resources, requests, maps…"
            className="w-full pl-9 pr-10 py-2 glass-input text-[13px] rounded-xl"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]"
            >
              <HiX size={14} />
            </button>
          )}
          {!search && (
            <kbd className="hidden sm:inline-flex items-center absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[var(--color-on-surface-variant)] opacity-50 bg-[var(--color-surface-container)] rounded px-1.5 py-0.5 font-mono">
              ⌘K
            </kbd>
          )}
        </div>

        <div className="flex items-center gap-1 ml-auto">

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2.5 rounded-xl hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors"
          >
            {isDark ? <HiSun size={19} /> : <HiMoon size={19} />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => { setShowNotif(p => !p); setShowProfile(false); }}
              className="p-2.5 rounded-xl hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors relative"
            >
              <HiBell size={19} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-error)]"
                  style={{ boxShadow: '0 0 6px var(--color-error)' }}
                />
              )}
            </button>

            <AnimatePresence>
              {showNotif && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-14 w-80 card-level-3 p-2 z-50"
                >
                  <div className="flex items-center justify-between px-3 py-2 mb-1">
                    <p className="text-[12px] font-bold text-[var(--color-on-surface)] uppercase tracking-widest">
                      Notifications {unreadCount > 0 && <span className="text-[var(--color-primary)]">({unreadCount})</span>}
                    </p>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-[10px] text-[var(--color-primary)] hover:underline font-medium">
                        Mark all read
                      </button>
                    )}
                  </div>
                  {notifications.map(n => (
                    <div key={n.id} className={`px-3 py-2.5 rounded-xl mx-1 my-0.5 flex items-start gap-3 cursor-pointer transition-colors ${n.unread ? 'bg-[var(--color-primary)]/8 hover:bg-[var(--color-primary)]/12' : 'hover:bg-[var(--color-surface-variant)]'}`}>
                      <span className="text-lg shrink-0 mt-0.5">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] text-[var(--color-on-surface)] font-medium leading-snug">{n.text}</p>
                        <p className="text-[10px] text-[var(--color-on-surface-variant)] mt-0.5 uppercase tracking-wider font-bold">{n.time}</p>
                      </div>
                      {n.unread && <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0 mt-1.5" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User profile dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => { setShowProfile(p => !p); setShowNotif(false); }}
              className="hidden sm:flex items-center gap-2.5 ml-2 pl-3 border-l border-[var(--color-outline-variant)] hover:bg-[var(--color-surface-variant)] rounded-xl px-3 py-1.5 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-sovereign flex items-center justify-center text-white text-[11px] font-black">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[11px] uppercase font-bold text-[var(--color-on-surface-variant)] tracking-wider">Trust</span>
                <span className="text-[13px] font-bold text-[var(--color-primary)]">{user?.trustScore || 50}%</span>
              </div>
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-14 w-56 card-level-3 p-2 z-50"
                >
                  <div className="px-3 py-2 mb-1 border-b border-[var(--color-outline-variant)]">
                    <p className="text-[13px] font-semibold text-[var(--color-on-surface)] truncate">{user?.name}</p>
                    <p className="text-[11px] text-[var(--color-on-surface-variant)] capitalize">{user?.role} · Lv.{user?.level || 1}</p>
                  </div>
                  {[
                    { icon: <HiUser size={14} />, label: 'Profile', to: '/settings' },
                    { icon: <HiDocumentText size={14} />, label: 'My Receipts', to: '/receipts' },
                    { icon: <HiCog size={14} />, label: 'Settings', to: '/settings' },
                  ].map(item => (
                    <button
                      key={item.label}
                      onClick={() => { navigate(item.to); setShowProfile(false); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors text-[13px] font-medium"
                    >
                      {item.icon} {item.label}
                    </button>
                  ))}
                  <div className="border-t border-[var(--color-outline-variant)] mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[var(--color-error)]/15 text-[var(--color-error)] transition-colors text-[13px] font-medium"
                    >
                      <HiLogout size={14} /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
