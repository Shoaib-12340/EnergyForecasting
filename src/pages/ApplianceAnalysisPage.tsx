import React, { useEffect, useState } from 'react';
import {
  Tv,
  Utensils,
  Refrigerator as FridgeIcon,
  Flame,
  ThermometerSun,
  Zap,
  CheckCircle2,
  AlertCircle,
  Activity,
  ArrowUpRight,
  TrendingUp,
  Filter,
  Home,
} from 'lucide-react';
import { apiService } from '../services/api';
import { ApplianceData } from '../types';
import { Card } from '../components/common/Card';
import { StatCard } from '../components/common/StatCard';
import { Badge } from '../components/common/Badge';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { ApplianceBarChart } from '../components/charts/ApplianceBarChart';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { useSettings } from '../context/SettingsContext';

export const ApplianceAnalysisPage: React.FC = () => {
  const { households, selectedHouseId, setSelectedHouseId } = useSettings();
  const [appliances, setAppliances] = useState<ApplianceData[]>([]);
  const [selectedApplianceId, setSelectedApplianceId] = useState<string>('app_dishwasher');
  const [isLoading, setIsLoading] = useState(true);
  const [totalHouseholdKWh, setTotalHouseholdKWh] = useState(18.6);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await apiService.getApplianceData(selectedHouseId);
        setAppliances(res.appliances);
        setTotalHouseholdKWh(res.totalConsumptionKWh);
      } catch (err) {
        console.error('Error fetching appliances:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedHouseId]);

  if (isLoading || appliances.length === 0) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={4} />
        <LoadingSkeleton type="chart" />
      </div>
    );
  }

  const selectedAppliance =
    appliances.find((a) => a.id === selectedApplianceId) || appliances[0];
  const highestAppliance = appliances.reduce(
    (max, a) => (a.consumptionKWh > max.consumptionKWh ? a : max),
    appliances[0]
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Filter and Selectors Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <Tv className="w-5 h-5 text-emerald-600" />
            Appliance-Level Consumption Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            REFIT Sub-metered channel monitoring & operational cycle profiling
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Select Household */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs flex-1 sm:flex-initial">
            <Home className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-500 font-medium">Household:</span>
            <select
              value={selectedHouseId}
              onChange={(e) => setSelectedHouseId(e.target.value)}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer"
            >
              {households.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>

          {/* Select Appliance Dropdown */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs flex-1 sm:flex-initial">
            <Filter className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-800 font-medium">Appliance:</span>
            <select
              value={selectedApplianceId}
              onChange={(e) => setSelectedApplianceId(e.target.value)}
              className="bg-transparent text-emerald-950 font-bold focus:outline-none cursor-pointer"
            >
              {appliances.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.name} (Rank #{app.rank})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 1. APPLIANCE SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Current Power Draw"
          value={selectedAppliance.currentPowerWatts}
          unit="W"
          subtitle={`Status: ${selectedAppliance.status.toUpperCase()}`}
          icon={<Activity className="w-4 h-4 text-emerald-600" />}
          badgeText={selectedAppliance.status === 'active' ? 'Drawing Power' : 'Standby'}
          badgeVariant={selectedAppliance.status === 'active' ? 'emerald' : 'slate'}
          highlightColor="emerald"
        />

        <StatCard
          title="Daily Consumption"
          value={selectedAppliance.consumptionKWh}
          unit="kWh"
          subtitle={`Average: ${selectedAppliance.dailyAvgKWh} kWh/day`}
          icon={<Zap className="w-4 h-4 text-sky-600" />}
          highlightColor="blue"
        />

        <StatCard
          title="Household Share"
          value={`${selectedAppliance.percentage}%`}
          subtitle={`of ${totalHouseholdKWh} kWh today`}
          icon={<ArrowUpRight className="w-4 h-4 text-amber-600" />}
          highlightColor="amber"
        />

        <StatCard
          title="Appliance Rank"
          value={`#${selectedAppliance.rank}`}
          subtitle={selectedAppliance.rank === 1 ? 'Highest Consumer' : `out of ${appliances.length} appliances`}
          icon={<TrendingUp className="w-4 h-4 text-purple-600" />}
          badgeText={selectedAppliance.rank === 1 ? 'Top Consumer' : undefined}
          badgeVariant="rose"
        />

        <StatCard
          title="Active Run Time"
          value={selectedAppliance.runningHours}
          unit="hrs"
          subtitle={`Peak: ${selectedAppliance.peakWatts} W`}
          icon={<Tv className="w-4 h-4 text-slate-600" />}
        />
      </div>

      {/* 2. HIGHEST CONSUMER CALLOUT BANNER (IF NOT HIGHEST SELECTED) */}
      {selectedAppliance.id !== highestAppliance.id && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Note:</strong> The #1 highest energy consumer in your household is currently the{' '}
              <strong>{highestAppliance.name}</strong> ({highestAppliance.consumptionKWh} kWh, {highestAppliance.percentage}% share).
            </span>
          </div>
          <button
            onClick={() => setSelectedApplianceId(highestAppliance.id)}
            className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold shrink-0 cursor-pointer"
          >
            Switch to {highestAppliance.name}
          </button>
        </div>
      )}

      {/* 3. APPLIANCE HOURLY TREND & COMPARISON CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Selected Appliance Hourly 24h Profile */}
        <div className="lg:col-span-2">
          <Card
            title={`${selectedAppliance.name} Power Draw Profile`}
            subtitle={selectedAppliance.description}
          >
            <div className="h-72 sm:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={selectedAppliance.hourlyTrend}
                  margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="appGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `${val}W`}
                  />
                  <Tooltip
                    formatter={(val: any) => [`${val} Watts`, 'Active Power']}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderRadius: '0.75rem',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="consumptionWatts"
                    name="Power Draw (Watts)"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#appGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Comparison Bar Chart */}
        <div>
          <Card
            title="Appliance Load Comparison"
            subtitle="Comparing all sub-metered channels"
          >
            <ApplianceBarChart
              appliances={appliances}
              onSelectAppliance={(app) => setSelectedApplianceId(app.id)}
            />
          </Card>
        </div>
      </div>

      {/* 4. APPLIANCE INVENTORY & SPECIFICATION TABLE */}
      <Card
        title="Appliance Telemetry Roster"
        subtitle="Full REFIT household channel sub-meter readings and power ratings"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Appliance Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Daily Usage (kWh)</th>
                <th className="py-3 px-4">Share (%)</th>
                <th className="py-3 px-4">Avg Power (W)</th>
                <th className="py-3 px-4">Peak Draw (W)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appliances.map((app) => (
                <tr
                  key={app.id}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    selectedApplianceId === app.id ? 'bg-emerald-50/40 font-semibold' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                        app.rank === 1
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {app.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-900 font-bold flex items-center gap-2">
                    {app.name}
                    {app.rank === 1 && (
                      <span className="text-[10px] bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded border border-rose-200">
                        Top Draw
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{app.category}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{app.consumptionKWh} kWh</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${app.percentage}%` }}
                        />
                      </div>
                      <span className="text-slate-700">{app.percentage}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{app.averageWatts} W</td>
                  <td className="py-3.5 px-4 text-slate-600">{app.peakWatts} W</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={app.status === 'active' ? 'emerald' : 'slate'}
                      size="xs"
                      dot={app.status === 'active'}
                    >
                      {app.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedApplianceId(app.id)}
                      className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 cursor-pointer"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
