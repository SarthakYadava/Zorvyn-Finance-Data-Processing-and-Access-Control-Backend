'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md';
  loading?: boolean;
  children: ReactNode;
}

const variants = {
  primary: 'bg-blue-500 hover:bg-blue-400 text-white shadow-[0_12px_30px_-18px_rgba(59,130,246,0.95)] disabled:opacity-50',
  secondary:
    'border border-slate-700 bg-slate-800/90 text-slate-100 hover:border-slate-600 hover:bg-slate-700/90',
  danger: 'bg-red-600 hover:bg-red-500 text-white shadow-[0_12px_30px_-18px_rgba(239,68,68,0.95)]',
  ghost: 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center gap-2 rounded-xl font-medium cursor-pointer disabled:cursor-not-allowed disabled:translate-y-0 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading && (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
