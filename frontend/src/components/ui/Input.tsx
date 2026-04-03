'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className = '', ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-slate-300">{label}</label>
      )}
      <input
        ref={ref}
        {...props}
        className={`w-full rounded-xl border border-slate-700 bg-slate-800/95 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 ${className}`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
});
