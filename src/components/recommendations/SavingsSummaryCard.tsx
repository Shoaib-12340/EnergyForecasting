import React from 'react';
import { PiggyBank, Sparkles, TrendingDown, CheckCircle2 } from 'lucide-react';
import { Recommendation } from '../../types';

interface SavingsSummaryCardProps {
  recommendations: Recommendation[];
}

export const SavingsSummaryCard: React.FC<SavingsSummaryCardProps> = ({ recommendations }) => {
  const activeRecs = recommendations.filter((r) => r.status === 'active');
  const appliedRecs = recommendations.filter((r) => r.status === 'applied');

  const potentialKWh = activeRecs.reduce((sum, r) => sum + r.potentialSavingsKWh, 0);
  const potentialCost = activeRecs.reduce((sum, r) => sum + r.potentialSavingsCost, 0);

  const realizedKWh = appliedRecs.reduce((sum, r) => sum + r.potentialSavingsKWh, 0);
  const realizedCost = appliedRecs.reduce((sum, r) => sum + r.potentialSavingsCost, 0);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <PiggyBank className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Optimization Overview
              </span>
              <h3 className="text-base font-bold text-white">Savings Potential</h3>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            {activeRecs.length} Active Insights
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
              <span>Active Potential</span>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-400">
              ${potentialCost.toFixed(2)}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 font-medium">~{potentialKWh.toFixed(1)} kWh / day</p>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Realized Savings</span>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-sky-400">
              ${realizedCost.toFixed(2)}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 font-medium">~{realizedKWh.toFixed(1)} kWh / day</p>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-700/70 text-xs text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1 text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          ML-generated behavioral heuristics
        </span>
        <span className="text-[11px] text-slate-500">Non-intrusive</span>
      </div>
    </div>
  );
};
