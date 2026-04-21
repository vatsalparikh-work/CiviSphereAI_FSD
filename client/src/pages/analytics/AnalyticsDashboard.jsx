import { motion } from 'framer-motion';
import GlassCard, { StatCard } from '../../components/ui/GlassCard';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend,
} from 'recharts';
import { HiGift, HiHeart, HiGlobe, HiTrendingUp } from 'react-icons/hi';

const monthlyTrend = [
  { month: 'Jan', donations: 245, fulfilled: 165 },
  { month: 'Feb', donations: 312, fulfilled: 200 },
  { month: 'Mar', donations: 428, fulfilled: 285 },
  { month: 'Apr', donations: 510, fulfilled: 350 },
  { month: 'May', donations: 620, fulfilled: 420 },
  { month: 'Jun', donations: 750, fulfilled: 490 },
];

const categoryData = [
  { name: 'Food',        value: 3200, color: '#00e5b0' },
  { name: 'Clothing',    value: 2100, color: '#4d8eff' },
  { name: 'Electronics', value: 1800, color: '#b08aff' },
  { name: 'Books',       value: 1500, color: '#ffb020' },
  { name: 'Medical',     value: 900,  color: '#ff5f6e' },
  { name: 'Education',   value: 700,  color: '#00d4c8' },
];

const sdgGoals = [
  { number: '1',  label: 'No Poverty',        color: '#e5243b', pct: 72 },
  { number: '2',  label: 'Zero Hunger',        color: '#DDA63A', pct: 88 },
  { number: '12', label: 'Responsible Consump',color: '#BF8B2E', pct: 94 },
  { number: '17', label: 'Partnerships',       color: '#19486A', pct: 65 },
];

const esgData = [
  { metric: 'Environmental', score: 82, color: '#00e5b0' },
  { metric: 'Social',        score: 91, color: '#4d8eff' },
  { metric: 'Governance',    score: 78, color: '#b08aff' },
];

const leaderboard = [
  { rank: 1, name: 'TechCorp CSR',   points: 4000, donations: 180, badge: '🥇', locality: 'BKC'    },
  { rank: 2, name: 'Rahul Patel',    points: 2500, donations: 50,  badge: '🥈', locality: 'Dadar'  },
  { rank: 3, name: 'Green Earth NGO',points: 3000, donations: 60,  badge: '🥉', locality: 'Worli'  },
];

const tooltipStyle = {
  background: 'rgba(19,22,29,0.96)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '12px',
  color: '#eef0f5',
  fontSize: '12px',
};

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">📊 Impact Analytics</h1>
        <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
          Real-time insights on donations, community impact, and sustainability metrics
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<HiGift />}       label="Total Donations"      value={<AnimatedCounter value={15420} />} trend="+18% this month" trendUp color="primary" delay={0} />
        <StatCard icon={<HiHeart />}      label="People Helped"        value={<AnimatedCounter value={8930} />}  trend="+12% this month" trendUp color="success" delay={0.1} />
        <StatCard icon={<HiGlobe />}      label="CO₂ Saved (kg)"       value={<AnimatedCounter value={5130} />}  trend="+23% this month" trendUp color="accent"  delay={0.2} />
        <StatCard icon={<HiTrendingUp />} label="Waste Reduced (kg)"   value={<AnimatedCounter value={12800} />} trend="+15% this month" trendUp color="error"   delay={0.3} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-5 gap-6">
        <GlassCard hover={false} className="lg:col-span-3">
          <h3 className="text-[var(--color-on-surface)] font-semibold text-[15px] mb-5">📈 Monthly Trends</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="gDon"  x1="0" y1="0" x2="0" y2="1"><stop offset="5%"  stopColor="#4d8eff" stopOpacity={0.4}/><stop offset="95%" stopColor="#4d8eff" stopOpacity={0}/></linearGradient>
                <linearGradient id="gFul"  x1="0" y1="0" x2="0" y2="1"><stop offset="5%"  stopColor="#00e5b0" stopOpacity={0.4}/><stop offset="95%" stopColor="#00e5b0" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="rgba(136,144,164,0.7)" fontSize={11} />
              <YAxis stroke="rgba(136,144,164,0.7)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#8890a4' }} />
              <Area type="monotone" dataKey="donations" stroke="#4d8eff" fill="url(#gDon)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="fulfilled"  stroke="#00e5b0" fill="url(#gFul)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard hover={false} className="lg:col-span-2">
          <h3 className="text-[var(--color-on-surface)] font-semibold text-[15px] mb-5">📊 Category Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis type="number" stroke="rgba(136,144,164,0.7)" fontSize={11} />
              <YAxis type="category" dataKey="name" stroke="rgba(136,144,164,0.7)" fontSize={11} width={72} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* ESG Score */}
        <GlassCard hover={false}>
          <h3 className="text-[var(--color-on-surface)] font-semibold text-[15px] mb-5">🏆 ESG Score</h3>
          <div className="space-y-5">
            {esgData.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[var(--color-on-surface-variant)]">{item.metric}</span>
                  <span className="text-[var(--color-on-surface)] font-bold">{item.score}/100</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[var(--color-surface-container)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ duration: 1.5, delay: i * 0.2 }}
                    style={{ background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-2xl bg-[var(--color-success)]/8 border border-[var(--color-success)]/25 text-center">
            <p className="text-[var(--color-success)] text-[11px] font-bold uppercase tracking-widest">Overall ESG Rating</p>
            <p className="text-4xl font-black text-[var(--color-on-surface)] mt-1">A+</p>
          </div>
        </GlassCard>

        {/* SDG */}
        <GlassCard hover={false}>
          <h3 className="text-[var(--color-on-surface)] font-semibold text-[15px] mb-5">🌐 SDG Contribution</h3>
          <div className="space-y-4">
            {sdgGoals.map((sdg, i) => (
              <div key={i}>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[11px] font-black shrink-0" style={{ background: sdg.color }}>
                    {sdg.number}
                  </div>
                  <span className="text-[var(--color-on-surface-variant)] text-[12px] flex-1">{sdg.label}</span>
                  <span className="text-[var(--color-on-surface)] text-[12px] font-bold">{sdg.pct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-surface-container)] overflow-hidden">
                  <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${sdg.pct}%` }} transition={{ duration: 1.2, delay: i * 0.15 }} style={{ background: sdg.color }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Leaderboard */}
        <GlassCard hover={false}>
          <h3 className="text-[var(--color-on-surface)] font-semibold text-[15px] mb-5">🏅 Community Leaders</h3>
          <div className="space-y-3">
            {leaderboard.map((user, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--color-surface-variant)] transition-colors cursor-pointer"
              >
                <span className="text-2xl w-8 text-center">{user.badge}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-[var(--color-on-surface)] font-semibold truncate">{user.name}</p>
                  <p className="text-[11px] text-[var(--color-on-surface-variant)]">{user.donations} donations · {user.locality}</p>
                </div>
                <span className="text-[var(--color-primary)] font-bold text-[13px]">{user.points} XP</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
