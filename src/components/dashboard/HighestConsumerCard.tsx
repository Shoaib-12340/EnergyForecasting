import React from 'react';
import { Utensils, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ApplianceData } from '../../types';

interface HighestConsumerCardProps {
  appliance: ApplianceData;
}

export const HighestConsumerCard: React.FC<HighestConsumerCardProps> = ({ appliance }) => {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600 border border-amber-200/60">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Highest Energy Consumer
              </h4>
              <p className="text-xs font-medium text-amber-600">Rank #1 Appliance</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-amber-100/70 text-amber-800 border border-amber-200">
            {appliance.percentage}% of total
          </span>
        </div>

        <div className="my-3">
          <h3 className="text-xl font-bold text-slate-900">{appliance.name}</h3>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {appliance.consumptionKWh}
            </span>
            <span className="text-sm font-semibold text-slate-500">kWh</span>
            <span className="text-xs text-slate-400 ml-1 font-normal">today</span>
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Active Peak Draw:</span>
            <span className="font-semibold text-slate-800">{appliance.peakWatts} W</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Daily Average:</span>
            <span className="font-semibold text-slate-800">{appliance.dailyAvgKWh} kWh/day</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Recent Trend:</span>
            <span className="font-semibold text-rose-600 inline-flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +4.2% vs last week
            </span>
          </div>
        </div>
      </div>

      <Link
        to="/appliances"
        className="inline-flex items-center justify-between w-full text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 px-3.5 py-2 rounded-lg border border-emerald-200/80 transition-colors"
      >
        <span>Inspect Appliance Breakdown</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
};
