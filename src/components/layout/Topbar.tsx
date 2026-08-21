import React, { useState } from 'react';
import {
  Menu,
  Bell,
  Home,
  CheckCircle,
  AlertTriangle,
  Info,
  Calendar,
  X,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': {
    title: 'Energy Dashboard',
    subtitle: 'Real-time overview and key operational metrics',
  },
  '/energy-analysis': {
    title: 'Energy Analysis',
    subtitle: 'Detailed historical breakdown and consumption patterns',
  },
  '/appliances': {
    title: 'Appliance Analysis',
    subtitle: 'Sub-metered appliance consumption & load breakdown',
  },
  '/forecast': {
    title: 'Machine Learning Forecast',
    subtitle: 'Predictive energy demand horizons and peak period detection',
  },
  '/recommendations': {
    title: 'Energy Recommendations',
    subtitle: 'Actionable load-shifting and efficiency recommendations',
  },
  '/history': {
    title: 'Historical Records',
    subtitle: 'Audit past consumption records and forecast accuracy',
  },
  '/settings': {
    title: 'Settings & Preferences',
    subtitle: 'Manage user profile, energy units, and future API connectivity',
  },
};

export const Topbar: React.FC<TopbarProps> = ({ onOpenMobileMenu }) => {
  const location = useLocation();
  const { user } = useAuth();
  const { households, selectedHouseId, setSelectedHouseId } = useSettings();
  const [showNotifications, setShowNotifications] = useState(false);

  const currentPage = pageTitles[location.pathname] || {
    title: 'Smart Energy Portal',
    subtitle: 'Energy Consumption Forecasting & Optimization',
  };

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Peak Period Alert (18:00 – 21:00)',
      time: '15m ago',
      desc: 'High demand forecasted. Shift heavy appliances to off-peak.',
    },
    {
      id: 2,
      type: 'info',
      title: 'Forecast Model Updated',
      time: '1h ago',
      desc: 'XGBoost regression weights updated from REFIT baseline.',
    },
    {
      id: 3,
      type: 'success',
      title: 'Optimal Band Achieved',
      time: '3h ago',
      desc: 'Morning base load remained 12% below monthly average.',
    },
  ];

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            {currentPage.title}
          </h1>
          <p className="hidden sm:block text-xs text-slate-500 font-normal">
            {currentPage.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200/80 text-xs">
          <Home className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={selectedHouseId}
            onChange={(e) => setSelectedHouseId(e.target.value)}
            className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer text-xs"
          >
            {households.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium">
          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
          <span>{todayFormatted}</span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Notifications & Alerts
                  </h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                    3 New
                  </span>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {mockAlerts.map((alert) => (
                  <div key={alert.id} className="py-2.5 flex items-start gap-2.5">
                    {alert.type === 'warning' && (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    )}
                    {alert.type === 'info' && (
                      <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    )}
                    {alert.type === 'success' && (
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-800 truncate">{alert.title}</p>
                        <span className="text-[10px] text-slate-400">{alert.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{alert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2.5 border-t border-slate-100 text-center">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                >
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
