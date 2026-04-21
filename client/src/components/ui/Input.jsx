import { forwardRef } from 'react';

const Input = forwardRef(({ label, icon, error, className = '', ...props }, ref) => (
  <div className="space-y-2">
    {label && <label className="block label-text text-[12px] font-medium uppercase tracking-wider">{label}</label>}
    <div className="relative group">
      {icon && <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--color-outline-variant)] text-[15px] group-focus-within:text-[var(--color-primary)] transition-colors pointer-events-none">{icon}</span>}
      <input
        ref={ref}
        className={`
          w-full input-pulse text-[14px] py-2
          ${icon ? 'pl-8' : 'pl-0'}
          ${error ? 'box-shadow-[0_1px_0_var(--color-error)] focus:shadow-[0_2px_0_var(--color-error)]' : ''}
          ${className}
        `}
        {...props}
      />
    </div>
    {error && <p className="text-[var(--color-error)] text-[11px] label-text pl-1">{error}</p>}
  </div>
));

Input.displayName = 'Input';
export default Input;

export function Select({ label, options = [], className = '', ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="block label-text text-[12px] font-medium uppercase tracking-wider">{label}</label>}
      <select
        className={`w-full input-pulse text-[14px] py-2 appearance-none cursor-pointer bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23484849' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")] bg-[position:right_0_center] bg-no-repeat pr-6 ${className}`}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value} className="bg-[var(--color-surface-container)] text-[var(--color-on-surface)]">{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export function Textarea({ label, className = '', ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="block label-text text-[12px] font-medium uppercase tracking-wider">{label}</label>}
      <textarea
        className={`w-full input-pulse text-[14px] py-2 min-h-[100px] resize-y ${className}`}
        {...props}
      />
    </div>
  );
}
