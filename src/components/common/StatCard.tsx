import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { Badge } from './Badge';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: {
    value: number;
    period?: string;
    isPositiveGood?: boolean;
  };
  subtitle?: string;
  icon?: React.ReactNode;
  badgeText?: string;
  badgeVariant?: 'emerald' | 'blue' | 'amber' | 'rose' | 'slate' | 'purple';
  highlightColor?: 'emerald' | 'blue' | 'amber' | 'rose';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  change,
  subtitle,
  icon,
  badgeText,
  badgeVariant = 'emerald',
  highlightColor,
  className = '',
}) => {
  const isIncrease = change && change.value > 0;
  const isNeutral = change && change.value === 0;

  // In energy consumption, an increase is usually more costly (unless generation)
  const isPositiveStatus = change
    ? change.isPositiveGood !== undefined
      ? (isIncrease ? change.isPositiveGood : !change.isPositiveGood)
      : !isIncrease // default: increase in consumption is marked red/amber, drop is green
    : true;

  const colorAccents = {
    emerald: 'border-l-4 border-l-emerald-500',
    blue: 'border-l-4 border-l-sky-500',
    amber: 'border-l-4 border-l-amber-500',
    rose: 'border-l-4 border-l-rose-500',
  };

  return (
    <div
      className={`bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between ${
        highlightColor ? colorAccents[highlightColor] : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</span>
        {icon && <div className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-600">{icon}</div>}
      </div>

      <div className="my-2.5">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{value}</span>
          {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
        {change && (
          <div className="flex items-center gap-1">
            <span
              className={`inline-flex items-center gap-0.5 font-semibold ${
                isNeutral
                  ? 'text-slate-500'
                  : isPositiveStatus
                  ? 'text-emerald-600'
                  : 'text-rose-600'
              }`}
            >
              {isNeutral ? (
                <Minus className="w-3.5 h-3.5" />
              ) : isIncrease ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {isIncrease ? '+' : ''}
              {change.value}%
            </span>
            <span className="text-slate-400">vs {change.period || 'prev period'}</span>
          </div>
        )}

        {badgeText && <Badge variant={badgeVariant} size="xs">{badgeText}</Badge>}

        {subtitle && !change && !badgeText && (
          <span className="text-slate-500 text-xs font-normal">{subtitle}</span>
        )}
      </div>
    </div>
  );
};
