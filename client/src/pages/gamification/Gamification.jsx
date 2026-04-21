import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import { useAuth } from '../../context/AuthContext';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';

const badges = [
  { name: 'First Donation',    icon: '🎁', desc: 'Made your first donation',    rarity: 'common',    earned: true  },
  { name: 'Helping Hand',      icon: '🤝', desc: 'Donated 10 items',             rarity: 'rare',      earned: true  },
  { name: 'Eco Warrior',       icon: '🌿', desc: 'Saved 100kg carbon',           rarity: 'rare',      earned: true  },
  { name: 'Community Hero',    icon: '🦸', desc: 'Helped 50 people',             rarity: 'epic',      earned: false },
  { name: 'Streak Master',     icon: '🔥', desc: '7-day donation streak',        rarity: 'rare',      earned: false },
  { name: 'Volunteer Star',    icon: '⭐', desc: '50 volunteer hours',           rarity: 'epic',      earned: false },
  { name: 'Legend',            icon: '👑', desc: 'Reached level 10',             rarity: 'legendary', earned: false },
  { name: 'Disaster Responder',icon: '🚨', desc: 'Volunteered in 3 disasters',   rarity: 'epic',      earned: false },
];

const rarityConfig = {
  common:    { border: 'border-[var(--color-outline-variant)]',             text: 'text-[var(--color-on-surface-variant)]', glow: '' },
  rare:      { border: 'border-[var(--color-primary)]/50',                  text: 'text-[var(--color-primary)]',            glow: 'shadow-[0_0_20px_rgba(77,142,255,0.2)]' },
  epic:      { border: 'border-[var(--color-tertiary)]/50',                 text: 'text-[var(--color-tertiary)]',           glow: 'shadow-[0_0_20px_rgba(176,138,255,0.2)]' },
  legendary: { border: 'border-[var(--color-warning)]/60',                  text: 'text-[var(--color-warning)]',            glow: 'shadow-[0_0_24px_rgba(255,176,32,0.3)]' },
};

const leaderboard = [
  { rank: 1, name: 'TechCorp CSR',      avatar: 'T', points: 4000, streak: 0,  level: 9, locality: 'BKC'     },
  { rank: 2, name: 'HelpIndia NGO',     avatar: 'H', points: 3500, streak: 0,  level: 8, locality: 'Colaba'  },
  { rank: 3, name: 'Green Earth',       avatar: 'G', points: 3000, streak: 0,  level: 8, locality: 'Worli'   },
  { rank: 4, name: 'Rahul Patel',       avatar: 'R', points: 2500, streak: 8,  level: 7, locality: 'Dadar'   },
  { rank: 5, name: 'Vikram Singh',      avatar: 'V', points: 1800, streak: 3,  level: 6, locality: 'Thane'   },
  { rank: 6, name: 'Priya Sharma',      avatar: 'P', points: 1200, streak: 5,  level: 5, locality: 'Andheri' },
];

export default function Gamification() {
  const { user } = useAuth();
  const xpCurrent = user?.points || 0;
  const xpForLevel = 500;
  const xpPct = Math.min((xpCurrent % xpForLevel) / xpForLevel * 100, 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">🏅 Achievements & Gamification</h1>
        <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">Earn badges, maintain streaks, and compete with your community</p>
      </div>

      {/* Player Card */}
      <GlassCard hover={false} className="bg-gradient-to-br from-[rgba(77,142,255,0.08)] via-[rgba(176,138,255,0.05)] to-[rgba(0,229,176,0.07)] border border-[var(--color-primary)]/20">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[var(--color-primary-container)] to-[var(--color-tertiary)] flex items-center justify-center text-4xl text-white font-black shadow-[0_0_28px_rgba(77,142,255,0.4)]">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="text-2xl font-bold text-[var(--color-on-surface)]">{user?.name || 'Community Member'}</h2>
            <p className="text-[var(--color-on-surface-variant)] capitalize text-[13px]">
              {user?.role || 'Resident'} · {user?.location?.city || 'Mumbai'}
            </p>
            <div className="flex flex-wrap gap-6 mt-4 justify-center md:justify-start">
              <div>
                <span className="text-2xl font-black text-[var(--color-primary)]">Lv.{user?.level || 1}</span>
                <p className="text-[var(--color-on-surface-variant)] text-[10px] uppercase tracking-wider mt-0.5">Level</p>
              </div>
              <div>
                <span className="text-2xl font-black text-[var(--color-success)]"><AnimatedCounter value={user?.points || 0} /></span>
                <p className="text-[var(--color-on-surface-variant)] text-[10px] uppercase tracking-wider mt-0.5">Total XP</p>
              </div>
              <div>
                <span className="text-2xl font-black text-[var(--color-warning)]">{user?.currentStreak || 0}🔥</span>
                <p className="text-[var(--color-on-surface-variant)] text-[10px] uppercase tracking-wider mt-0.5">Streak</p>
              </div>
              <div>
                <span className="text-2xl font-black text-[var(--color-tertiary)]"><AnimatedCounter value={user?.donationCount || 0} /></span>
                <p className="text-[var(--color-on-surface-variant)] text-[10px] uppercase tracking-wider mt-0.5">Donations</p>
              </div>
            </div>
          </div>
          {/* XP Bar */}
          <div className="w-full md:w-52 space-y-2">
            <div className="flex justify-between text-[11px]">
              <span className="text-[var(--color-on-surface-variant)] uppercase tracking-wider">XP Progress</span>
              <span className="text-[var(--color-on-surface)] font-bold">{xpCurrent % xpForLevel} / {xpForLevel}</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[var(--color-surface-container)] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary-container)] via-[var(--color-tertiary)] to-[var(--color-success)]"
                initial={{ width: 0 }}
                animate={{ width: `${xpPct}%` }}
                transition={{ duration: 1.5 }}
              />
            </div>
            <p className="text-center text-[10px] text-[var(--color-on-surface-variant)]">
              {xpForLevel - (xpCurrent % xpForLevel)} XP to next level
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Badges */}
      <div>
        <h2 className="text-lg font-bold text-[var(--color-on-surface)] mb-4">🎖️ Badge Collection</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, i) => {
            const cfg = rarityConfig[badge.rarity] || rarityConfig.common;
            return (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ delay: i * 0.05 }}
                className={`card-level-3 p-5 text-center border-2 transition-all duration-300 card-hover
                  ${badge.earned ? `${cfg.border} ${cfg.glow}` : 'border-[var(--color-outline-variant)] opacity-40'}
                `}
              >
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="text-[var(--color-on-surface)] text-[13px] font-bold mb-1">{badge.name}</h3>
                <p className="text-[var(--color-on-surface-variant)] text-[11px] mb-2">{badge.desc}</p>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${cfg.text}`}>{badge.rarity}</span>
                {badge.earned && <div className="mt-2 text-[var(--color-success)] text-[11px] font-semibold">✅ Earned</div>}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <GlassCard hover={false}>
        <h2 className="text-lg font-bold text-[var(--color-on-surface)] mb-5">🏆 Community Leaderboard</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[var(--color-on-surface-variant)] text-[10px] uppercase tracking-widest border-b border-[var(--color-outline-variant)]">
                <th className="pb-3 px-2">Rank</th>
                <th className="pb-3 px-2">Member</th>
                <th className="pb-3 px-2">Locality</th>
                <th className="pb-3 px-2">Level</th>
                <th className="pb-3 px-2">XP</th>
                <th className="pb-3 px-2">Streak</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((u, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[var(--color-outline-variant)]/30 hover:bg-[var(--color-surface-variant)] transition-colors"
                >
                  <td className="py-3 px-2 text-lg">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${u.rank}`}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-primary-container)] to-[var(--color-tertiary)] flex items-center justify-center text-white text-[11px] font-black shrink-0">
                        {u.avatar}
                      </div>
                      <span className="text-[var(--color-on-surface)] text-[13px] font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-[var(--color-on-surface-variant)] text-[13px]">{u.locality}</td>
                  <td className="py-3 px-2 text-[var(--color-tertiary)] text-[13px] font-bold">Lv.{u.level}</td>
                  <td className="py-3 px-2 text-[var(--color-primary)] text-[13px] font-bold">{u.points}</td>
                  <td className="py-3 px-2 text-[var(--color-warning)] text-[13px]">{u.streak > 0 ? `${u.streak}🔥` : '—'}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
