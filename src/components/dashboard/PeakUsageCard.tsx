import React from 'react';
import { AlertTriangle, Clock, ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PeakUsageCardProps {
  peakPeriod?: string;
  description?: string;
}

export const PeakUsageCard: React.FC<PeakUsageCardProps> = ({
  peakPeriod = '18:00 – 21:00 (6 PM – 9 PM)',
  description = 'Higher-than-normal energy consumption is expected during this evening period.',
}) => {
  return (
    <div className="bg-gradient-to-br from-amber-50/60 via-white to-white rounded-xl p-5 border border-amber-200/80 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 border border-amber-300/40">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Predicted Peak Period
              </h4>
              <p className="text-xs font-medium text-amber-700">Grid High-Tariff Alert</p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            High Load
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-center gap-2 text-slate-900">
            <Clock className="w-5 h-5 text-amber-600 shrink-0" />
            <span className="text-xl font-bold tracking-tight">{peakPeriod}</span>
          </div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">{description}</p>
        </div>

        <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-200 text-xs text-amber-900 mb-4">
          <p className="font-medium flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            Advisory Action:
          </p>
          <p className="text-[11px] text-slate-700 mt-0.5">
            Consider shifting high-load appliances (Dishwasher, Washing Machine) to after 21:30 or before 17:00.
          </p>
        </div>
      </div>

      <Link
        to="/forecast"
        className="inline-flex items-center justify-between w-full text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-3.5 py-2 rounded-lg border border-slate-200 transition-colors"
      >
        <span>View Hourly Peak Forecast</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
};
