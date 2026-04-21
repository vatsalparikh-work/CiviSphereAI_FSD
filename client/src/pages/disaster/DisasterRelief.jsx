import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/AnimatedCounter';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { communityAPI } from '../../api/axios';
import toast from 'react-hot-toast';
import { HiLightningBolt, HiPlus, HiUserGroup, HiShieldCheck, HiWifi, HiRefresh } from 'react-icons/hi';

const emergencyTypes = [
  { type: 'flood',           icon: '🌊', label: 'Flood',             color: 'from-blue-500/20 to-blue-600/10',   border: 'border-blue-500/30',   filterColor: '#3b82f6' },
  { type: 'fire',            icon: '🔥', label: 'Fire',              color: 'from-red-500/20 to-red-600/10',     border: 'border-red-500/30',    filterColor: '#ef4444' },
  { type: 'food_shortage',   icon: '🍚', label: 'Food Shortage',     color: 'from-amber-500/20 to-amber-600/10', border: 'border-amber-500/30',  filterColor: '#f59e0b' },
  { type: 'medical',         icon: '🏥', label: 'Medical Emergency', color: 'from-green-500/20 to-green-600/10', border: 'border-green-500/30',  filterColor: '#10b981' },
  { type: 'education_crisis',icon: '📚', label: 'Education Crisis',  color: 'from-purple-500/20 to-purple-600/10',border:'border-purple-500/30', filterColor: '#8b5cf6' },
  { type: 'earthquake',      icon: '🏔️', label: 'Earthquake',        color: 'from-gray-500/20 to-gray-600/10',   border: 'border-gray-500/30',   filterColor: '#6b7280' },
];

const severityColors = { low: 'success', medium: 'warning', high: 'danger', critical: 'danger' };

// Realistic single disaster record
const seedDisaster = {
  id: 'dis-1',
  title: 'Flooding in Western Suburbs',
  type: 'flood',
  severity: 'high',
  status: 'responding',
  affectedPeople: 5000,
  location: 'Andheri–Goregaon–Malad Corridor',
  reportedBy: 'Admin User',
  resourcesNeeded: [
    { category: 'Food', quantity: 1000, fulfilled: 420 },
    { category: 'Medical', quantity: 200, fulfilled: 85 },
    { category: 'Clothing', quantity: 500, fulfilled: 215 },
    { category: 'Shelter Kits', quantity: 150, fulfilled: 60 },
  ],
  volunteers: 14,
  ngos: 3,
  updates: [
    { message: '🚁 Rescue helicopter deployed in Andheri East sector', time: '18m ago', live: true },
    { message: '🍱 Food distribution underway at 3 community centers', time: '1.5h ago', live: false },
    { message: '🏠 320 families relocated to government shelters', time: '3h ago', live: false },
    { message: '⚡ Power restored in Goregaon North zone', time: '5h ago', live: false },
  ],
};

const supplyCategories = [
  { label: 'Food Packets',    icon: '🍱', field: 'food' },
  { label: 'Water Bottles',   icon: '💧', field: 'water' },
  { label: 'Fire Safety Kits',icon: '🧯', field: 'fire' },
  { label: 'Medicine',        icon: '💊', field: 'medicine' },
  { label: 'Blankets',        icon: '🛏️', field: 'blankets' },
  { label: 'Shelter Kits',    icon: '⛺', field: 'shelter' },
  { label: 'Rescue Tools',    icon: '🔦', field: 'rescue' },
];

export default function DisasterRelief() {
  const { user, isAuthenticated } = useAuth();
  const [showDeclare,       setShowDeclare]       = useState(false);
  const [showVolunteer,     setShowVolunteer]      = useState(false);
  const [showSupply,        setShowSupply]         = useState(false);
  const [activeFilter,      setActiveFilter]       = useState('all');
  const [selectedDisaster,  setSelectedDisaster]   = useState(seedDisaster);
  const [updates,           setUpdates]            = useState(seedDisaster.updates);
  const [supplyForm,        setSupplyForm]         = useState({});
  const [isLive,            setIsLive]             = useState(true);

  // Simulate live updates ticker
  useEffect(() => {
    if (!isLive) return;
    const liveMessages = [
      '📦 New supply drop confirmed at Malad relief center',
      '🤝 12 new volunteers checked in via CiviSphere AI',
      '🏥 Medical team dispatched to sector 7',
      '📡 Emergency broadcast sent to 8,200 residents',
    ];
    let idx = 0;
    const interval = setInterval(() => {
      const msg = liveMessages[idx % liveMessages.length];
      setUpdates(prev => [{ message: msg, time: 'just now', live: true }, ...prev.slice(0, 5)]);
      idx++;
    }, 12000);
    return () => clearInterval(interval);
  }, [isLive]);

  const handleVolunteer = () => {
    if (!isAuthenticated) { toast.error('Please sign in to volunteer'); return; }
    setShowVolunteer(true);
  };

  const handleDonate = () => {
    if (!isAuthenticated) { toast.error('Please sign in to donate supplies'); return; }
    setShowSupply(true);
  };

  const confirmVolunteer = () => {
    setShowVolunteer(false);
    toast.success('🎖️ You are now assigned as a disaster volunteer! Check your dashboard for mission details.');
  };

  const confirmSupply = () => {
    const items = Object.entries(supplyForm).filter(([, v]) => v > 0).map(([k, v]) => `${v} ${k}`).join(', ');
    if (!items) { toast.error('Please specify at least one supply quantity'); return; }
    setShowSupply(false);
    setSupplyForm({});
    toast.success(`🚚 Supply donation confirmed: ${items}. Pickup will be coordinated by CiviSphere AI.`);
  };

  const filtered = activeFilter === 'all' ? [seedDisaster] : [seedDisaster].filter(d => d.type === activeFilter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight flex items-center gap-2">
            🚨 Disaster Relief Command
          </h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            Real-time emergency response and resource mobilization
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setIsLive(p => !p)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-medium border transition-all ${isLive ? 'bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/30' : 'border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)]'}`}
          >
            <HiWifi size={14} /> {isLive ? 'LIVE' : 'Paused'}
          </button>
          <Button
            onClick={() => { if (!isAuthenticated) { toast.error('Sign in required'); return; } setShowDeclare(true); }}
            icon={<HiLightningBolt />}
            variant="danger"
            className="emergency-pulse"
          >
            Declare Emergency
          </Button>
        </div>
      </div>

      {/* Emergency Type Filter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {emergencyTypes.map((et, i) => (
          <motion.button
            key={et.type}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActiveFilter(activeFilter === et.type ? 'all' : et.type)}
            className={`bg-gradient-to-br ${et.color} border ${et.border} rounded-2xl p-4 text-center transition-all hover:-translate-y-1 ${activeFilter === et.type ? 'ring-2 ring-offset-1 ring-offset-transparent' : ''}`}
            style={activeFilter === et.type ? { ringColor: et.filterColor } : {}}
          >
            <div className="text-3xl mb-2">{et.icon}</div>
            <p className="text-[var(--color-on-surface)] text-[12px] font-semibold">{et.label}</p>
          </motion.button>
        ))}
      </div>

      {/* Active Disaster */}
      {selectedDisaster && filtered.length > 0 && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {/* Main disaster card */}
            <GlassCard className="border border-[var(--color-error)]/20 emergency-pulse" hover={false}>
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-[18px] font-bold text-[var(--color-on-surface)]">{selectedDisaster.title}</h2>
                    <Badge variant={severityColors[selectedDisaster.severity]}>{selectedDisaster.severity}</Badge>
                  </div>
                  <p className="text-[var(--color-on-surface-variant)] text-[13px]">
                    📍 {selectedDisaster.location} · Status: <span className="text-[var(--color-warning)] font-semibold capitalize">{selectedDisaster.status}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[var(--color-error)] text-2xl font-black">{selectedDisaster.affectedPeople.toLocaleString()}</p>
                  <p className="text-[var(--color-on-surface-variant)] text-[11px] uppercase tracking-wider">People Affected</p>
                </div>
              </div>

              {/* Resource progress bars */}
              <h3 className="text-[var(--color-on-surface)] font-semibold text-[14px] mb-3">📦 Resource Needs</h3>
              <div className="space-y-3">
                {selectedDisaster.resourcesNeeded.map((res, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="text-[var(--color-on-surface-variant)]">{res.category}</span>
                      <span className="text-[var(--color-on-surface)] font-semibold">{res.fulfilled}/{res.quantity}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--color-surface-container)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-success)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${(res.fulfilled / res.quantity) * 100}%` }}
                        transition={{ duration: 1.2, delay: i * 0.15 }}
                      />
                    </div>
                    <p className="text-[10px] text-[var(--color-on-surface-variant)] mt-0.5">
                      {Math.round((res.fulfilled / res.quantity) * 100)}% fulfilled
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Response Team Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: selectedDisaster.volunteers, label: 'Volunteers', color: 'text-[var(--color-primary)]' },
                { value: selectedDisaster.ngos, label: 'NGOs Active', color: 'text-[var(--color-success)]' },
                { value: 4, label: 'Relief Centers', color: 'text-[var(--color-tertiary)]' },
              ].map((stat, i) => (
                <GlassCard key={i} className="text-center py-5" hover={false}>
                  <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
                  <p className="text-[var(--color-on-surface-variant)] text-[12px] mt-1">{stat.label}</p>
                </GlassCard>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button className="w-full" icon={<HiUserGroup />} onClick={handleVolunteer}>
                Volunteer Now
              </Button>
              <Button className="w-full" variant="success" icon={<HiShieldCheck />} onClick={handleDonate}>
                Donate Supplies
              </Button>
            </div>
          </div>

          {/* Live Updates Feed */}
          <GlassCard hover={false} className="h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--color-on-surface)] font-semibold text-[14px]">📡 Live Updates</h3>
              {isLive && (
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--color-success)] uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" /> Live
                </span>
              )}
            </div>
            <div className="space-y-3">
              <AnimatePresence>
                {updates.map((update, i) => (
                  <motion.div
                    key={update.message + i}
                    initial={{ opacity: 0, x: -10, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: 'auto' }}
                    className={`border-l-2 pl-3 py-1 ${update.live ? 'border-[var(--color-success)]' : 'border-[var(--color-primary)]'}`}
                  >
                    <p className="text-[var(--color-on-surface)] text-[12px] leading-snug">{update.message}</p>
                    <p className="text-[var(--color-on-surface-variant)] text-[10px] mt-0.5 uppercase tracking-wider">{update.time}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Declare Emergency Modal */}
      <Modal isOpen={showDeclare} onClose={() => setShowDeclare(false)} title="🚨 Declare Emergency">
        <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowDeclare(false); toast.success('Emergency declared! Volunteers and NGOs are being notified.'); }}>
          <Input label="Emergency Title" placeholder="e.g., Flooding in residential area" required />
          <Textarea label="Description" placeholder="Describe the emergency situation..." required />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block label-text text-[12px] font-medium uppercase tracking-wider">Type</label>
              <select className="w-full glass-input rounded-xl px-4 py-2.5 text-[13px]">
                {emergencyTypes.map(et => <option key={et.type} value={et.type}>{et.icon} {et.label}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block label-text text-[12px] font-medium uppercase tracking-wider">Severity</label>
              <select className="w-full glass-input rounded-xl px-4 py-2.5 text-[13px]">
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🟠 High</option>
                <option value="critical">🔴 Critical</option>
              </select>
            </div>
          </div>
          <Input label="Estimated People Affected" type="number" placeholder="500" />
          <Input label="Location" placeholder="Area name, city, landmark" />
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" type="button" onClick={() => setShowDeclare(false)}>Cancel</Button>
            <Button type="submit" variant="danger">Declare Emergency</Button>
          </div>
        </form>
      </Modal>

      {/* Volunteer Modal */}
      <Modal isOpen={showVolunteer} onClose={() => setShowVolunteer(false)} title="🤝 Join as Disaster Volunteer" size="sm">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--color-primary)]/8 border border-[var(--color-primary)]/20">
            <p className="text-[13px] text-[var(--color-on-surface)]">
              You're volunteering for: <strong>Flooding in Western Suburbs</strong>
            </p>
            <p className="text-[12px] text-[var(--color-on-surface-variant)] mt-1">Your role will be assigned based on your skills and location.</p>
          </div>
          <div className="space-y-2">
            <label className="block label-text text-[12px] font-medium uppercase tracking-wider">Your Skills / Resources</label>
            <div className="grid grid-cols-2 gap-2">
              {['First Aid', 'Driving', 'Cooking', 'Medical', 'Logistics', 'Communication'].map(skill => (
                <label key={skill} className="flex items-center gap-2 cursor-pointer text-[13px] text-[var(--color-on-surface-variant)]">
                  <input type="checkbox" className="accent-[var(--color-primary)]" /> {skill}
                </label>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[var(--color-success)]/10 border border-[var(--color-success)]/30">
            <p className="text-[var(--color-success)] text-[12px] font-semibold">🌟 Earn +100 trust points + Disaster Responder badge!</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setShowVolunteer(false)}>Cancel</Button>
            <Button onClick={confirmVolunteer}>Confirm Volunteer</Button>
          </div>
        </div>
      </Modal>

      {/* Donate Supplies Modal */}
      <Modal isOpen={showSupply} onClose={() => setShowSupply(false)} title="🚚 Donate Disaster Supplies" size="md">
        <div className="space-y-4">
          <p className="text-[13px] text-[var(--color-on-surface-variant)]">Specify quantities for each supply category:</p>
          <div className="grid grid-cols-2 gap-3">
            {supplyCategories.map(cat => (
              <div key={cat.field} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-surface-container-high)]">
                <span className="text-xl">{cat.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-[var(--color-on-surface)] truncate">{cat.label}</p>
                  <input
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={supplyForm[cat.field] || ''}
                    onChange={e => setSupplyForm(f => ({ ...f, [cat.field]: parseInt(e.target.value) || 0 }))}
                    className="w-full mt-1 px-2 py-1 glass-input rounded-lg text-[12px]"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setShowSupply(false)}>Cancel</Button>
            <Button variant="success" onClick={confirmSupply}>Confirm Donation</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
