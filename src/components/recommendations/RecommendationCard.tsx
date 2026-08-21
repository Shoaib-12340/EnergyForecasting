import React from 'react';
import { AlertCircle, AlertTriangle, Info, Check, X, Clock, Zap, ArrowUpRight } from 'lucide-react';
import { Recommendation } from '../../types';
import { Badge, BadgeVariant } from '../common/Badge';
import { Button } from '../common/Button';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onApply?: (id: string) => void;
  onDismiss?: (id: string) => void;
  onReactivate?: (id: string) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  onApply,
  onDismiss,
  onReactivate,
}) => {
  const severityConfig: Record<
    string,
    { variant: BadgeVariant; icon: React.ReactNode; border: string; bg: string }
  > = {
    high: {
      variant: 'rose',
      icon: <AlertCircle className="w-4 h-4 text-rose-600" />,
      border: 'border-l-4 border-l-rose-500 border-slate-200',
      bg: 'bg-white',
    },
    medium: {
      variant: 'amber',
      icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
      border: 'border-l-4 border-l-amber-500 border-slate-200',
      bg: 'bg-white',
    },
    low: {
      variant: 'blue',
      icon: <Info className="w-4 h-4 text-sky-600" />,
      border: 'border-l-4 border-l-sky-500 border-slate-200',
      bg: 'bg-white',
    },
    info: {
      variant: 'slate',
      icon: <Info className="w-4 h-4 text-slate-500" />,
      border: 'border-l-4 border-l-slate-400 border-slate-200',
      bg: 'bg-white',
    },
  };

  const currentCfg = severityConfig[recommendation.severity] || severityConfig.info;

  return (
    <div
      className={`rounded-xl p-5 border shadow-xs transition-all ${currentCfg.border} ${currentCfg.bg} ${
        recommendation.status !== 'active' ? 'opacity-75 bg-slate-50/50' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={currentCfg.variant} size="sm">
            {currentCfg.icon}
            <span className="capitalize">{recommendation.severity} Severity</span>
          </Badge>

          {recommendation.appliance && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200">
              {recommendation.appliance}
            </span>
          )}

          {recommendation.timeWindow && (
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {recommendation.timeWindow}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400">{recommendation.timestamp}</span>
          {recommendation.status === 'applied' && (
            <Badge variant="emerald" size="xs">
              ✓ Applied
            </Badge>
          )}
          {recommendation.status === 'dismissed' && (
            <Badge variant="slate" size="xs">
              Dismissed
            </Badge>
          )}
        </div>
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-1.5">{recommendation.title}</h3>
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
        {recommendation.description}
      </p>

      {recommendation.impact && (
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700 mb-4">
          <span className="font-semibold text-slate-900">Projected Impact: </span>
          {recommendation.impact}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
            <Zap className="w-3.5 h-3.5" />
            <span>Save: <strong>~{recommendation.potentialSavingsKWh} kWh</strong></span>
          </div>
          <div className="text-slate-600">
            <span>Est. Savings: </span>
            <strong className="text-slate-900">${recommendation.potentialSavingsCost.toFixed(2)}</strong>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {recommendation.status === 'active' ? (
            <>
              {onDismiss && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss(recommendation.id)}
                  className="text-slate-500 hover:text-slate-700"
                >
                  Dismiss
                </Button>
              )}
              {onApply && (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Check className="w-3.5 h-3.5" />}
                  onClick={() => onApply(recommendation.id)}
                >
                  Mark as Implemented
                </Button>
              )}
            </>
          ) : (
            onReactivate && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReactivate(recommendation.id)}
              >
                Reactivate Recommendation
              </Button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
