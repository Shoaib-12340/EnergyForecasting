import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, BookOpen, Layers, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Zap className="w-4 h-4 fill-current" />
              </div>
              <span className="text-base font-extrabold text-white">
                Energy<span className="text-emerald-500">IQ</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Energy Consumption Forecasting and Optimization System. Developed for university major project demonstration.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Application Pages</h4>
            <ul className="space-y-2">
              <li><Link to="/dashboard" className="hover:text-emerald-400 transition-colors">Dashboard</Link></li>
              <li><Link to="/energy-analysis" className="hover:text-emerald-400 transition-colors">Energy Analysis</Link></li>
              <li><Link to="/appliances" className="hover:text-emerald-400 transition-colors">Appliance Breakdown</Link></li>
              <li><Link to="/forecast" className="hover:text-emerald-400 transition-colors">ML Forecasts</Link></li>
              <li><Link to="/recommendations" className="hover:text-emerald-400 transition-colors">Recommendations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Academic Research</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-emerald-400" /> REFIT Dataset Benchmark</li>
              <li className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-emerald-400" /> Non-Intrusive Load Monitoring</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> XGBoost & LSTM Forecasting</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Project Disclaimer</h4>
            <p className="text-[11px] leading-relaxed text-slate-400 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              ⚡ This platform provides analytical insights and behavioral energy-saving recommendations. It does not exert automated hardware control over household appliances.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} EnergyIQ. University Major Project Demonstration. Built with React, Vite & Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 transition-colors">Frontend Architecture Specification</span>
            <span className="hover:text-slate-300 transition-colors">API Ready (FastAPI Contract)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
