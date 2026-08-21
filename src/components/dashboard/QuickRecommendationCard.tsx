import React from 'react';
import { Lightbulb, ArrowRight, CheckCircle2, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Recommendation } from '../../types';

interface QuickRecommendationCardProps {
  recommendation: Recommendation;
}

export const QuickRecommendationCard: React.FC<QuickRecommendationCardProps> = ({
  recommendation,
}) => {
  return (
    <div className="bg-emerald-900 text-white rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
      {/* Subtle decorative background pattern */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-emerald-800/40 blur-xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-800 text-emerald-300 border border-emerald-700">
              <Lightbulb className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Optimization Opportunity
              </span>
              <h4 className="text-xs font-medium text-emerald-100">Smart Energy Insight</h4>
            </div>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 capitalize">
            {recommendation.severity} Priority
          </span>
        </div>

        <h3 className="text-base font-bold text-white mb-1.5 leading-snug">
          {recommendation.title}
        </h3>
        <p className="text-xs text-emerald-100/90 leading-relaxed line-clamp-3 mb-4">
          {recommendation.description}
        </p>

        <div className="flex items-center gap-3 bg-emerald-800/60 p-3 rounded-lg border border-emerald-700/60 text-xs mb-4">
          <div className="flex items-center gap-1.5 text-emerald-200">
            <TrendingDown className="w-4 h-4 text-emerald-400" />
            <span>Save:</span>
            <strong className="text-white font-bold">~{recommendation.potentialSavingsKWh} kWh</strong>
          </div>
          <div className="w-px h-3 bg-emerald-700" />
          <div className="text-emerald-200">
            <span>Est. Value:</span> <strong className="text-emerald-300 font-bold">${recommendation.potentialSavingsCost.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 pt-2">
        <span className="text-[11px] text-emerald-300/80">Provides insights only</span>
        <Link
          to="/recommendations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-lg transition-colors shadow-xs"
        >
          <span>View All Recommendations</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
