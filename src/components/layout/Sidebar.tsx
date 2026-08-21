import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart2,
  Tv,
  TrendingUp,
  Lightbulb,
  History,
  Settings,
  LogOut,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Energy Analysis', path: '/energy-analysis', icon: BarChart2 },
    { name: 'Appliances', path: '/appliances', icon: Tv },
    { name: 'Forecast', path: '/forecast', icon: TrendingUp },
    { name: 'Recommendations', path: '/recommendations', icon: Lightbulb },
    { name: 'History', path: '/history', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of EnergyIQ?')) {
      logout();
      navigate('/login');
    }
  };

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-40 bg-white border-r border-slate-200/80 transition-all duration-300 ease-in-out flex flex-col justify-between
    ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
    ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
  `;

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden backdrop-blur-xs"
          onClick={onCloseMobile}
        />
      )}

      <aside className={sidebarClasses}>
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100">
            <NavLink
              to="/dashboard"
              className="flex items-center gap-3 overflow-hidden group"
              onClick={onCloseMobile}
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-xs group-hover:bg-emerald-700 transition-colors">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              {(!isCollapsed || isMobileOpen) && (
                <div className="min-w-0 transition-opacity duration-200">
                  <span className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-0.5">
                    Energy<span className="text-emerald-600">IQ</span>
                  </span>
                  <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest -mt-1">
                    Forecasting Sys
                  </span>
                </div>
              )}
            </NavLink>

            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          <nav className="p-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group
                    ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700 shadow-xs border border-emerald-200/80 font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }
                    ${isCollapsed && !isMobileOpen ? 'justify-center px-2' : ''}
                  `}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon
                    className="w-4 h-4 shrink-0 transition-colors group-hover:text-emerald-600"
                  />
                  {(!isCollapsed || isMobileOpen) && (
                    <span className="truncate">{item.name}</span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-100 bg-slate-50/50">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-white border border-slate-200/70 ${
              isCollapsed && !isMobileOpen ? 'justify-center p-1.5' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>

            {(!isCollapsed || isMobileOpen) && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-800 truncate">{user?.name || 'Household User'}</p>
                <p className="text-[10px] text-slate-500 truncate">{user?.email || 'user@energyiq.io'}</p>
              </div>
            )}

            {(!isCollapsed || isMobileOpen) && (
              <button
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

          {isCollapsed && !isMobileOpen && (
            <button
              onClick={handleLogout}
              className="mt-2 w-full p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
