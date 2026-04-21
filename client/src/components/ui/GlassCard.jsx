import { motion } from 'framer-motion';

const colorMap = {
  primary: { bg: 'from-[var(--color-primary-dim)] to-transparent', icon: 'text-[var(--color-primary)]' },
  success: { bg: 'from-[var(--color-success)]/20 to-transparent', icon: 'text-[var(--color-success)]' },
  error: { bg: 'from-[var(--color-error)]/20 to-transparent', icon: 'text-[var(--color-error)]' },
};

export default function GlassCard({ children, className = '', hover = true, level = 2, ...props }) {
  const cardClass = level === 3 ? 'card-level-3' : 'card-level-2';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`${cardClass} p-6 ${hover ? 'hover:-translate-y-1 transition-transform duration-300' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({ icon, label, value, trend, trendUp, color = 'primary', delay = 0 }) {
  const c = colorMap[color] || colorMap.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`card-level-3 p-6 relative overflow-hidden group`}
    >
      {/* Ambient glow */}
      <div className={`absolute -inset-4 w-32 h-32 rounded-full bg-gradient-to-br ${c.bg} blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-center text-2xl text-[var(--color-primary)] drop-shadow-[0_0_10px_rgba(133,173,255,0.4)]">
            {icon}
          </div>
          {trend && (
            <span className={`label-text text-[11px] font-bold px-2 py-0.5 rounded-full ${trendUp ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' : 'bg-[var(--color-error)]/10 text-[var(--color-error)]'}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
        <div>
          <p className="label-text text-[12px] uppercase tracking-widest mb-1 opacity-70">{label}</p>
          <p className="text-3xl font-extrabold tracking-tight text-[var(--color-on-surface)]">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}
