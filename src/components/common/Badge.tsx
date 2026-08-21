import React from 'react';

export type BadgeVariant = 'emerald' | 'blue' | 'amber' | 'rose' | 'slate' | 'purple' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  blue: 'bg-sky-50 text-sky-700 border-sky-200/80',
  amber: 'bg-amber-50 text-amber-700 border-amber-200/80',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/80',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200/80',
  neutral: 'bg-gray-50 text-gray-700 border-gray-200',
};

const dotColors: Record<BadgeVariant, string> = {
  emerald: 'bg-emerald-500',
  blue: 'bg-sky-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  slate: 'bg-slate-500',
  purple: 'bg-purple-500',
  neutral: 'bg-gray-500',
};

const sizeStyles = {
  xs: 'text-[10px] px-1.5 py-0.5 font-medium',
  sm: 'text-xs px-2.5 py-0.5 font-medium',
  md: 'text-sm px-3 py-1 font-medium',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'emerald',
  size = 'sm',
  className = '',
  dot = false,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse`} />}
      {children}
    </span>
  );
};
