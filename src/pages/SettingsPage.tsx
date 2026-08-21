import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Sliders,
  Bell,
  Server,
  Save,
  CheckCircle2,
  Database,
  Cloud,
  Cpu,
  RefreshCw,
  Home,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useNotification } from '../context/NotificationContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const SettingsPage: React.FC = () => {
  const { profile, updateProfile, households, selectedHouseId, setSelectedHouseId } = useSettings();
  const { addToast } = useNotification();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [tariffRate, setTariffRate] = useState(profile.tariffRate.toString());
  const [energyUnit, setEnergyUnit] = useState<'kWh' | 'MWh'>(profile.energyUnit);
  const [peakAlerts, setPeakAlerts] = useState(profile.peakAlertsEnabled);
  const [dailySummary, setDailySummary] = useState(profile.dailySummaryEnabled);
  const [apiEndpoint, setApiEndpoint] = useState('http://localhost:8000/api/v1');
  const [selectedModel, setSelectedModel] = useState('xgboost');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({
        name,
        email,
        tariffRate: parseFloat(tariffRate) || 0.28,
        energyUnit,
        peakAlertsEnabled: peakAlerts,
        dailySummaryEnabled: dailySummary,
      });

      addToast({
        title: 'Settings Saved',
        message: 'Your profile and system preferences have been updated.',
        type: 'success',
      });
    } catch (err) {
      addToast({
        title: 'Save Failed',
        message: 'Could not save configuration settings.',
        type: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-emerald-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              System Settings & Profile Configuration
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage household profiles, unit preferences, notification alerts, and future API endpoints
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          isLoading={isSaving}
          leftIcon={<Save className="w-3.5 h-3.5" />}
          onClick={handleSave}
        >
          Save All Changes
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. USER PROFILE CARD */}
          <Card
            title={
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" />
                User Profile & Household
              </span>
            }
            subtitle="Household owner identity and regional electricity billing tariff"
          >
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Select REFIT Household
                  </label>
                  <select
                    value={selectedHouseId}
                    onChange={(e) => setSelectedHouseId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium"
                  >
                    {households.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Electricity Tariff ($ / kWh)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={tariffRate}
                    onChange={(e) => setTariffRate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* 2. PREFERENCES & NOTIFICATIONS CARD */}
          <Card
            title={
              <span className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-sky-600" />
                Measurement Units & Alerts
              </span>
            }
            subtitle="Configure telemetry display units and optimization notifications"
          >
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Primary Energy Unit
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setEnergyUnit('kWh')}
                    className={`py-2 px-3 rounded-xl border text-center font-semibold transition-all cursor-pointer ${
                      energyUnit === 'kWh'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Kilowatt-hours (kWh)
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnergyUnit('MWh')}
                    className={`py-2 px-3 rounded-xl border text-center font-semibold transition-all cursor-pointer ${
                      energyUnit === 'MWh'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Megawatt-hours (MWh)
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <h4 className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-slate-600" />
                  Alert Notifications
                </h4>

                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
                  <div>
                    <p className="font-semibold text-slate-800">Peak Demand Surge Warning</p>
                    <p className="text-[11px] text-slate-500">
                      Alert 30 mins prior to forecasted 18:00–21:00 peak hours
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={peakAlerts}
                    onChange={(e) => setPeakAlerts(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
                  <div>
                    <p className="font-semibold text-slate-800">Daily Efficiency Summary</p>
                    <p className="text-[11px] text-slate-500">
                      Morning briefing summarizing yesterday's consumption & savings
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={dailySummary}
                    onChange={(e) => setDailySummary(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                </label>
              </div>
            </div>
          </Card>
        </div>

        {/* 3. FUTURE API & BACKEND INTEGRATION PREVIEW */}
        <Card
          title={
            <span className="flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-600" />
              Future Backend & Machine Learning API Configuration
            </span>
          }
          subtitle="Designed for seamless connection with FastAPI, PostgreSQL, and Azure ML inference workers"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  FastAPI Backend Endpoint URL
                </label>
                <input
                  type="text"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  placeholder="http://localhost:8000/api/v1"
                  className="w-full font-mono px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 bg-slate-50/50"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  When the FastAPI backend is launched, update this endpoint or use <code>VITE_API_BASE_URL</code>.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Active Forecasting Model Architecture
                </label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-semibold"
                >
                  <option value="xgboost">XGBoost Regressor (Candidate Baseline)</option>
                  <option value="lightgbm">LightGBM Regressor</option>
                  <option value="lstm">LSTM Recurrent Deep Neural Network</option>
                  <option value="prophet">Prophet Additive Model</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <h4 className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-emerald-600" />
                Architecture Decoupling Guarantee
              </h4>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                All pages in this frontend interface communicate via the clean asynchronous service contract (<code>src/services/api.ts</code>).
              </p>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] space-y-1">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Frontend UI Service Layer:</span>
                  <span className="font-semibold text-emerald-600">✓ Fully Operational</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>FastAPI REST Endpoints:</span>
                  <span className="font-semibold text-sky-600">Mock Service Layer Connected</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>REFIT Dataset Pipeline:</span>
                  <span className="font-semibold text-slate-600">Mock Data Schema Ready</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
};
