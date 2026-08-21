import React, { useEffect, useState } from 'react';
import {
  BarChart2,
  Calendar,
  Zap,
  TrendingUp,
  AlertTriangle,
  Clock,
  DollarSign,
  Leaf,
  Activity,
  ArrowDownRight,
  ArrowUpRight,
} from 'lucide-react';
import { apiService } from '../services/api';
import { Card } from '../components/common/Card';
import { StatCard } from '../components/common/StatCard';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { PeakAnalysisChart } from '../components/charts/PeakAnalysisChart';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { HourlyEnergyReading, DailyEnergyReading, WeeklyEnergyReading } from '../types';

export const EnergyAnalysisPage: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<'today' | '7days' | '30days' | 'weekly'>('today');
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await apiService.getEnergyAnalysis(selectedRange);
        setData(res);
      } catch (err) {
        console.error('Failed to load energy analysis:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [selectedRange]);

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={4} />
        <LoadingSkeleton type="chart" />
      </div>
    );
  }

  const { stats, readings } = data;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-emerald-600" />
            Energy Consumption Overview & Deep Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Examine temporal load curves, peak metrics, and carbon emissions
          </p>
        </div>

        {/* Date Range Selector Buttons */}
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-medium self-stretch sm:self-auto justify-between">
          <button
            onClick={() => setSelectedRange('today')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedRange === 'today'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Hourly (Today)
          </button>
          <button
            onClick={() => setSelectedRange('7days')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedRange === '7days'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Daily (7 Days)
          </button>
          <button
            onClick={() => setSelectedRange('30days')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedRange === '30days'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly (30 Days)
          </button>
          <button
            onClick={() => setSelectedRange('weekly')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedRange === 'weekly'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Weekly Trends
          </button>
        </div>
      </div>

      {/* 1. CONSUMPTION STATISTICS KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Consumption"
          value={stats.totalKWh}
          unit="kWh"
          subtitle={`Total during ${data.range}`}
          icon={<Zap className="w-4 h-4 text-emerald-600" />}
          highlightColor="emerald"
        />

        <StatCard
          title="Average Consumption"
          value={stats.averageKWh}
          unit={selectedRange === 'today' ? 'kWh / hr' : 'kWh / day'}
          subtitle="Mean load level"
          icon={<Activity className="w-4 h-4 text-sky-600" />}
          highlightColor="blue"
        />

        <StatCard
          title="Maximum Peak Load"
          value={stats.maxKWh}
          unit="kWh"
          subtitle={`Min load: ${stats.minKWh} kWh`}
          icon={<ArrowUpRight className="w-4 h-4 text-rose-600" />}
          badgeText="Surge Point"
          badgeVariant="rose"
          highlightColor="rose"
        />

        <StatCard
          title="Estimated Cost & Carbon"
          value={`$${stats.estimatedCost}`}
          subtitle={`${stats.carbonKg} kg CO₂ footprint`}
          icon={<Leaf className="w-4 h-4 text-emerald-600" />}
          badgeText="At $0.28/kWh"
          badgeVariant="emerald"
        />
      </div>

      {/* 2. MAIN CONSUMPTION OVERVIEW CHART */}
      <Card
        title={`${data.range} Consumption Trend`}
        subtitle="Time-series load distribution showing peak and off-peak variance"
      >
        <div className="h-72 sm:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={readings}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey={
                  selectedRange === 'today'
                    ? 'time'
                    : selectedRange === '7days'
                    ? 'day'
                    : selectedRange === '30days'
                    ? 'date'
                    : 'week'
                }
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
                tickFormatter={(val) => `${val}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '0.75rem',
                  color: '#fff',
                  fontSize: '12px',
                  border: 'none',
                }}
              />
              <Area
                type="monotone"
                dataKey="actualKWh"
                name="Consumption (kWh)"
                stroke="#059669"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#areaGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* 3. PEAK ANALYSIS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card
            title="Peak Period Analysis"
            subtitle="Hourly distribution highlighting high-consumption threshold periods"
          >
            {selectedRange === 'today' ? (
              <PeakAnalysisChart hourlyData={readings as HourlyEnergyReading[]} />
            ) : (
              <div className="h-64 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={readings}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                      dataKey={selectedRange === '7days' ? 'day' : selectedRange === '30days' ? 'date' : 'week'}
                      stroke="#94a3b8"
                      fontSize={11}
                    />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderRadius: '0.75rem',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="peakKWh" name="Peak Load (kWh)" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="offPeakKWh" name="Off-Peak Load (kWh)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </Card>
        </div>

        {/* Peak Statistics Summary Card */}
        <div>
          <Card
            title="Peak Demand Breakdown"
            subtitle="Key peak load metrics for load shifting"
            className="h-full flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80">
                <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold mb-1">
                  <Clock className="w-4 h-4 text-amber-600" />
                  Highest Consumption Window
                </div>
                <div className="text-xl font-bold text-amber-950">18:00 – 21:00</div>
                <p className="text-[11px] text-amber-700 mt-1">
                  Evening dinner preparation & entertainment load convergence.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Average Peak Consumption:</span>
                  <span className="font-bold text-slate-800">{stats.avgPeakLoadKWh} kWh</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Peak Load Share:</span>
                  <span className="font-bold text-rose-600">38.4% of total</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Number of Peak Events:</span>
                  <span className="font-bold text-slate-800">{stats.peakHoursCount} events</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                <p className="font-semibold mb-0.5">💡 Peak Shifting Opportunity</p>
                <p className="text-[11px] text-emerald-800">
                  Moving 2.0 kWh out of the 18:00–21:00 peak window saves up to $18.40/month under time-of-use pricing.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
