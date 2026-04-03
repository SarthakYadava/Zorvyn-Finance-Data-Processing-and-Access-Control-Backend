import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.95)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
