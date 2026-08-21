import React from 'react';
import { DollarSign, Leaf, Zap, HelpCircle } from 'lucide-react';

interface TariffStatusCardProps {
  tariffRate?: number;
  monthlyCost?: number;
  carbonSavedKg?: number;
}

export const TariffStatusCard: React.FC<TariffStatusCardProps> = ({
  tariffRate = 0.28,
  monthlyCost = 156.24,
  carbonSavedKg = 14.8,
}) => {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-sky-50 text-sky-600 border border-sky-200/60">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Tariff & Sustainability
              </h4>
              <p className="text-xs font-medium text-slate-700">Cost & Environmental Metrics</p>
            </div>
          </div>
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
            ${tariffRate}/kWh
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-2">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-1 text-slate-500 text-xs mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span>Est. Month Cost</span>
            </div>
            <span className="text-xl font-bold text-slate-900">${monthlyCost.toFixed(2)}</span>
            <p className="text-[10px] text-slate-400 mt-0.5">Based on 30-day forecast</p>
          </div>

          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-1 text-slate-500 text-xs mb-1">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              <span>CO₂ Avoided</span>
            </div>
            <span className="text-xl font-bold text-emerald-700">{carbonSavedKg} kg</span>
            <p className="text-[10px] text-emerald-600/80 mt-0.5">Through peak shifting</p>
          </div>
        </div>
      </div>

      <div className="text-[11px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
        <span>Standard Flat Tariff (REFIT dataset)</span>
        <span className="text-emerald-600 font-medium">Optimal Band</span>
      </div>
    </div>
  );
};
