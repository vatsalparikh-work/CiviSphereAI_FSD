import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'btn-ethereal',
  secondary: 'bg-surface-container-high hover:bg-surface-variant text-on-surface border-none shadow-sm rounded-full',
  ghost: 'bg-transparent hover:bg-white/[0.04] text-on-surface-variant hover:text-on-surface',
  danger: 'bg-error/10 hover:bg-error/20 text-error border-none rounded-full',
  success: 'bg-success/10 hover:bg-success/20 text-success border-none rounded-full',
  outline: 'btn-outline-ethereal',
};

const sizes = {
  xs: 'px-2.5 py-1 text-[12px] rounded-full gap-1.5',
  sm: 'px-3 py-1.5 text-[13px] rounded-full gap-1.5',
  md: 'px-6 py-2.5 text-[14px] rounded-full gap-2',
  lg: 'px-8 py-3.5 text-[15px] rounded-full gap-2',
  xl: 'px-10 py-4 text-[16px] rounded-full gap-2.5',
};

const Button = forwardRef(({
  children, variant = 'primary', size = 'md', icon, loading, className = '', ...props
}, ref) => (
  <motion.button
    ref={ref}
    whileTap={{ scale: 0.97 }}
    className={`
      inline-flex items-center justify-center font-bold tracking-wide
      transition-all duration-200 cursor-pointer select-none
      disabled:opacity-40 disabled:pointer-events-none
      ${sizes[size] || sizes.md}
      ${variants[variant] || variants.primary}
      ${className}
    `}
    disabled={loading}
    {...props}
  >
    {loading ? (
      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path className="opacity-80" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" />
      </svg>
    ) : icon ? <span className="text-[1.1em] shrink-0">{icon}</span> : null}
    {children}
  </motion.button>
));

Button.displayName = 'Button';
export default Button;
