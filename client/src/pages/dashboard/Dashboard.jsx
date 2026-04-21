import { motion } from 'framer-motion';
import GlassCard, { StatCard } from '../../components/ui/GlassCard';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import Button from '../../components/ui/Button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { HiGift, HiHeart, HiUsers, HiTrendingUp, HiArrowRight, HiLightningBolt, HiClipboardList, HiMap, HiChat } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const donationTrend = [
  { month: 'Jan', donations: 245, impact: 165 },
  { month: 'Feb', donations: 312, impact: 200 },
  { month: 'Mar', donations: 428, impact: 285 },
  { month: 'Apr', donations: 510, impact: 350 },
  { month: 'May', donations: 620, impact: 420 },
  { month: 'Jun', donations: 750, impact: 490 },
];

const categoryData = [
  { name: 'Food', value: 3200, color: '#34d399' },
  { name: 'Clothing', value: 2100, color: '#818cf8' },
  { name: 'Electronics', value: 1800, color: '#a78bfa' },
  { name: 'Books', value: 1500, color: '#fbbf24' },
  { name: 'Medical', value: 900, color: '#fb7185' },
];

import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { activityAPI } from '../../api/axios';

const quickActions = [
  { label: 'Donate Items',   desc: 'Share resources',  icon: <HiGift />,         to: '/resources/donate',   gradient: 'from-[var(--color-success)] to-[var(--color-secondary-dim)]' },
  { label: 'Request Help',  desc: 'Get AI matched',   icon: <HiClipboardList />, to: '/resources/request',  gradient: 'from-[var(--color-primary-container)] to-[var(--color-primary-dim)]' },
  { label: 'Smart Map',     desc: 'Explore nearby',   icon: <HiMap />,           to: '/map',                gradient: 'from-[var(--color-tertiary)] to-[var(--color-tertiary-container)]' },
  { label: 'CiviBot AI',   desc: 'Civic intelligence',icon: <HiChat />,          to: '/chatbot',            gradient: 'from-[var(--color-secondary)] to-[var(--color-secondary-dim)]' },
];

const ease = [0.16, 1, 0.3, 1];
const tooltipStyle = { background: 'rgba(17,19,24,0.95)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#f0f1f3', fontSize: '12px' };

export default function Dashboard() {
  const { user } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loadingActivities, setLoadingActivities] = useState(true);

  useEffect(() => {
    // Fetch initial activities
    const fetchActivities = async () => {
      try {
        const res = await activityAPI.getAll({ limit: 10 });
        setActivities(res.data);
      } catch (err) {
        console.error('Failed to fetch activities:', err);
      } finally {
        setLoadingActivities(false);
      }
    };
    fetchActivities();

    // Live socket updates
    const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');
    socket.on('new_activity', (newActivity) => {
      setActivities((prev) => [newActivity, ...prev].slice(0, 10));
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 flex-wrap"
        >
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">
            Welcome back, {user?.name?.split(' ')[0] || 'Explorer'} 👋
          </h1>
          <span className="chip-intelligence text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
            CiviSphere AI
          </span>
        </motion.div>
        <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
          Here's your community intelligence dashboard for today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<HiGift />} label="Total Donations" value={<AnimatedCounter value={2540} />} trend="+18% this month" trendUp color="primary" delay={0} />
        <StatCard icon={<HiHeart />} label="People Helped" value={<AnimatedCounter value={1280} />} trend="+12% this month" trendUp color="emerald" delay={0.06} />
        <StatCard icon={<HiUsers />} label="Active Volunteers" value={<AnimatedCounter value={345} />} trend="+8% this month" trendUp color="accent" delay={0.12} />
        <StatCard icon={<HiTrendingUp />} label="Impact Score" value={<AnimatedCounter value={92} suffix="%" />} trend="+5% this month" trendUp color="amber" delay={0.18} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions.map((qa, i) => (
          <motion.div key={qa.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05, ease }}>
            <Link to={qa.to} className="block rounded-xl p-4 bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] hover:border-[var(--color-outline)] hover:bg-[var(--color-surface-variant)] transition-all group">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${qa.gradient} flex items-center justify-center text-[var(--color-surface)] text-base mb-3 group-hover:scale-105 group-hover:shadow-lg transition-all`}>
                {qa.icon}
              </div>
              <h3 className="text-[13px] font-semibold text-[var(--color-on-surface)] mb-0.5">{qa.label}</h3>
              <p className="text-[11px] text-[var(--color-on-surface-variant)]">{qa.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-5 gap-5">
        <GlassCard hover={false} className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[15px] font-semibold text-[var(--color-on-surface)]">Donation Trends</h3>
            <div className="flex gap-4 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" /> Donations</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--color-success)]" /> Impact</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={donationTrend}>
              <defs>
                <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" stroke="#4b5058" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4b5058" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'rgba(255,255,255,0.06)' }} />
              <Area type="monotone" dataKey="donations" stroke="#6366f1" fill="url(#gD)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="impact" stroke="#10b981" fill="url(#gI)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard hover={false} className="lg:col-span-2">
          <h3 className="text-[15px] font-semibold text-[var(--color-on-surface)] mb-5">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" stroke="none" paddingAngle={3}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', color: '#8b919a' }} />
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Activity Feed */}
      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-semibold text-[var(--color-on-surface)]">Recent Activity</h3>
          <Link to="/analytics" className="text-[var(--color-primary)] text-[12px] font-medium hover:text-[var(--color-primary-dim)] transition-colors flex items-center gap-1">
            View All <HiArrowRight size={12} />
          </Link>
        </div>
        <div className="space-y-1">
          {loadingActivities ? (
            <div className="text-center text-[var(--color-on-surface-variant)] text-[12px] py-4">Loading community activity...</div>
          ) : activities.length === 0 ? (
            <div className="text-center text-[var(--color-on-surface-variant)] text-[12px] py-4">No recent activity</div>
          ) : (
            activities.map((a, i) => (
              <motion.div
                key={a._id || i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.04, ease }}
                className="flex items-start gap-3.5 px-3 py-3 rounded-lg hover:bg-[var(--color-surface-variant)] transition-colors border border-transparent hover:border-[var(--color-outline-variant)]"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--color-surface-container-high)] flex items-center justify-center text-[18px] shrink-0 border border-[var(--color-outline-variant)]">
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-[13px] text-[var(--color-on-surface)] leading-relaxed">
                    <span className="font-semibold text-[var(--color-primary)]">{a.user?.name?.split(' ')[0] || 'A user'}</span>
                    {' '}
                    <span className="text-[var(--color-on-surface-variant)]">
                      {a.actionType === 'donated' ? 'donated' : a.actionType === 'requested' ? 'requested' : a.actionType === 'fulfilled' ? 'fulfilled a request for' : a.actionType === 'volunteer_joined' ? 'joined as a volunteer in' : a.actionType === 'ngo_pickup' ? 'arranged pickup for' : 'added disaster supply'}
                    </span>
                    {' '}
                    <span className="font-medium text-[var(--color-on-surface)]">{a.resourceName}</span>
                    <span className="text-[var(--color-on-surface-variant)]"> in {a.locality}</span>
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    {a.receiptId && (
                      <span className="text-[10px] font-mono font-medium text-[var(--color-outline)] bg-[var(--color-surface-container)] px-1.5 py-0.5 rounded-md">
                        {a.receiptId}
                      </span>
                    )}
                    {a.trustPointsAdded > 0 && (
                      <span className="text-[10px] font-bold text-[var(--color-success)] bg-[var(--color-success)]/10 px-1.5 py-0.5 rounded-md">
                        +{a.trustPointsAdded} TP
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-[var(--color-outline)] shrink-0 pt-1">
                  {new Date(a.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </motion.div>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
}
