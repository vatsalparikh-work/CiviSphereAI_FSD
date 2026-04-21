import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiX, HiHome, HiGift, HiClipboardList, HiMap, HiChartBar,
  HiLightningBolt, HiChat, HiStar, HiShieldCheck, HiUserGroup,
  HiLogout, HiDocumentText, HiCog, HiSparkles
} from 'react-icons/hi';

const navSections = {
  resident: [
    { label: 'Overview', items: [
      { to: '/dashboard', icon: <HiHome />, label: 'Dashboard' },
    ]},
    { label: 'Resources', items: [
      { to: '/resources/donate', icon: <HiGift />,           label: 'Donate Items' },
      { to: '/resources/request', icon: <HiClipboardList />, label: 'Request Help' },
    ]},
    { label: 'Discover', items: [
      { to: '/map',       icon: <HiMap />,      label: 'Smart Map' },
      { to: '/analytics', icon: <HiChartBar />, label: 'Analytics' },
      { to: '/chatbot',   icon: <HiChat />,     label: 'CiviBot AI' },
    ]},
    { label: 'Community', items: [
      { to: '/gamification', icon: <HiStar />,          label: 'Achievements' },
      { to: '/disaster',     icon: <HiLightningBolt />, label: 'Disaster Relief' },
    ]},
    { label: 'Account', items: [
      { to: '/receipts', icon: <HiDocumentText />, label: 'My Receipts' },
      { to: '/settings', icon: <HiCog />,          label: 'Settings' },
    ]},
  ],
  volunteer: [
    { label: 'Overview',   items: [{ to: '/dashboard', icon: <HiHome />, label: 'Dashboard' }] },
    { label: 'Action',     items: [
      { to: '/resources/donate',  icon: <HiGift />,          label: 'Donate Items' },
      { to: '/resources/request', icon: <HiClipboardList />, label: 'Help Requests' },
      { to: '/disaster',          icon: <HiLightningBolt />, label: 'Disaster Relief' },
    ]},
    { label: 'Explore', items: [
      { to: '/map',          icon: <HiMap />,      label: 'Smart Map' },
      { to: '/analytics',   icon: <HiChartBar />, label: 'Analytics' },
      { to: '/chatbot',     icon: <HiChat />,     label: 'CiviBot AI' },
      { to: '/gamification', icon: <HiStar />,    label: 'Achievements' },
    ]},
    { label: 'Account', items: [
      { to: '/receipts', icon: <HiDocumentText />, label: 'My Receipts' },
      { to: '/settings', icon: <HiCog />,          label: 'Settings' },
    ]},
  ],
  ngo: [
    { label: 'Overview',   items: [{ to: '/dashboard', icon: <HiHome />, label: 'Dashboard' }] },
    { label: 'Operations', items: [
      { to: '/resources/donate',  icon: <HiGift />,          label: 'List Resources' },
      { to: '/resources/request', icon: <HiClipboardList />, label: 'Requests' },
      { to: '/disaster',          icon: <HiLightningBolt />, label: 'Disaster Relief' },
    ]},
    { label: 'Intelligence', items: [
      { to: '/map',       icon: <HiMap />,      label: 'Smart Map' },
      { to: '/analytics', icon: <HiChartBar />, label: 'Analytics' },
      { to: '/chatbot',   icon: <HiChat />,     label: 'CiviBot AI' },
    ]},
    { label: 'Account', items: [
      { to: '/receipts', icon: <HiDocumentText />, label: 'Receipts' },
      { to: '/settings', icon: <HiCog />,          label: 'Settings' },
    ]},
  ],
  admin: [
    { label: 'Overview', items: [{ to: '/dashboard', icon: <HiHome />, label: 'Dashboard' }] },
    { label: 'Management', items: [
      { to: '/admin/users', icon: <HiUserGroup />,   label: 'Users' },
      { to: '/admin/fraud', icon: <HiShieldCheck />, label: 'Fraud Center' },
      { to: '/admin/audit', icon: <HiClipboardList />, label: 'Audit Logs' },
    ]},
    { label: 'Platform', items: [
      { to: '/analytics', icon: <HiChartBar />,     label: 'Analytics' },
      { to: '/disaster',  icon: <HiLightningBolt />, label: 'Disaster Relief' },
      { to: '/map',       icon: <HiMap />,           label: 'Smart Map' },
      { to: '/chatbot',   icon: <HiChat />,          label: 'CiviBot AI' },
    ]},
    { label: 'Account', items: [
      { to: '/receipts', icon: <HiDocumentText />, label: 'Receipts' },
      { to: '/settings', icon: <HiCog />,          label: 'Settings' },
    ]},
  ],
};

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-150 group relative ${
    isActive
      ? 'text-[var(--color-on-surface)] bg-[var(--color-surface-variant)]'
      : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-high)]'
  }`;

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role || 'resident';
  const sections = navSections[role] || navSections.resident;

  const handleLogout = () => { logout(); navigate('/'); onClose(); };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-[268px] z-50
        ethereal-glass border-r border-[var(--color-outline-variant)]
        flex flex-col
        transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-[64px] px-5 flex items-center justify-between border-b border-[var(--color-outline-variant)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-intelligence flex items-center justify-center shadow-[0_0_18px_rgba(77,142,255,0.45)]">
              <HiSparkles className="text-white text-[16px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-black text-[var(--color-on-surface)] tracking-tight leading-none">CiviSphere</span>
              <span className="text-[10px] font-bold gradient-intelligence tracking-widest uppercase">AI Platform</span>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)]">
            <HiX size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {sections.map(section => (
            <div key={section.label}>
              <p className="px-3 mb-2 text-[10px] font-bold text-[var(--color-on-surface-variant)] opacity-50 uppercase tracking-[0.15em]">
                {section.label}
              </p>
              <div className="space-y-0.5">
                {section.items.map(item => (
                  <NavLink key={item.to} to={item.to} onClick={onClose} className={linkClass}>
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.div
                            layoutId="activeNav"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[var(--color-primary)]"
                            style={{ boxShadow: '0 0 8px rgba(77,142,255,0.6)' }}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <span className={`text-[17px] shrink-0 ${isActive ? 'text-[var(--color-primary)]' : ''}`}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-[var(--color-outline-variant)]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[var(--color-surface-container)] hover:bg-[var(--color-surface-variant)] transition-colors">
            <div className="w-9 h-9 rounded-xl bg-gradient-sovereign flex items-center justify-center text-[var(--color-on-surface)] text-[13px] font-black shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[var(--color-on-surface)] truncate">{user?.name || 'User'}</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] capitalize font-medium">{user?.role || 'resident'} · Trust {user?.trustScore || 50}%</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg hover:bg-[var(--color-error)]/20 text-[var(--color-on-surface-variant)] hover:text-[var(--color-error)] transition-colors"
              title="Sign Out"
            >
              <HiLogout size={16} />
            </button>
          </div>

          {/* Version chip */}
          <p className="text-center text-[10px] text-[var(--color-on-surface-variant)] opacity-40 mt-3 font-mono tracking-widest">
            CIVISPHERE AI v2.0
          </p>
        </div>
      </aside>
    </>
  );
}
