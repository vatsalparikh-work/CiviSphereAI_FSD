import { useState, useEffect, useRef } from 'react';

export function AnimatedCounter({ value, duration = 1500, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref     = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step  = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [started, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const badgeVariants = {
  primary: 'bg-[rgba(77,142,255,0.12)] text-[var(--color-primary)] border-[rgba(77,142,255,0.25)]',
  success: 'bg-[rgba(0,229,176,0.12)] text-[var(--color-success)] border-[rgba(0,229,176,0.25)]',
  warning: 'bg-[rgba(255,176,32,0.12)] text-[var(--color-warning)] border-[rgba(255,176,32,0.25)]',
  danger:  'bg-[rgba(255,95,110,0.12)] text-[var(--color-error)]   border-[rgba(255,95,110,0.25)]',
  accent:  'bg-[rgba(176,138,255,0.12)] text-[var(--color-tertiary)] border-[rgba(176,138,255,0.25)]',
  default: 'bg-white/[0.05] text-[var(--color-on-surface-variant)] border-white/[0.08]',
};

const badgeSizes = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-[11px]',
  lg: 'px-3 py-1 text-[12px]',
};

export function Badge({ children, variant = 'default', size = 'sm' }) {
  return (
    <span className={`inline-flex items-center font-semibold rounded-md border ${badgeVariants[variant] || badgeVariants.default} ${badgeSizes[size]}`}>
      {children}
    </span>
  );
}

export function Loader({ size = 'md' }) {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex items-center justify-center py-16">
      <svg className={`animate-spin ${s[size]} text-[var(--color-primary)]`} viewBox="0 0 24 24" fill="none">
        <circle className="opacity-15" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path className="opacity-80" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
      </svg>
    </div>
  );
}

export function EmptyState({ icon = '📭', title = 'Nothing here yet', desc = 'Check back later or create something new.', action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4 opacity-80">{icon}</div>
      <h3 className="text-base font-semibold text-[var(--color-on-surface)] mb-2">{title}</h3>
      <p className="text-[13px] text-[var(--color-on-surface-variant)] max-w-xs">{desc}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
