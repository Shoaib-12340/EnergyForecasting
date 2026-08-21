import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  Clock,
  Cpu,
  ShieldCheck,
  Zap,
  BarChart2,
  HelpCircle,
  Sparkles,
  Layers,
  ArrowRight,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { apiService } from '../services/api';
import { ForecastPoint, ForecastSummary, ModelBenchmark } from '../types';
import { Card } from '../components/common/Card';
import { StatCard } from '../components/common/StatCard';
import { Badge } from '../components/common/Badge';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { ForecastChart } from '../components/charts/ForecastChart';
import { useSettings } from '../context/SettingsContext';

export const ForecastPage: React.FC = () => {
  const { households, selectedHouseId, setSelectedHouseId } = useSettings();
  const [horizon, setHorizon] = useState<'1h' | '6h' | '24h' | '7d'>('24h');
  const [selectedApplianceId, setSelectedApplianceId] = useState<string>('all');
  const [forecastPoints, setForecastPoints] = useState<ForecastPoint[]>([]);
  const [summary, setSummary] = useState<ForecastSummary | null>(null);
  const [benchmarks, setBenchmarks] = useState<ModelBenchmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchForecast = async () => {
      setIsLoading(true);
      try {
        const res = await apiService.getForecast(horizon, selectedHouseId, selectedApplianceId);
        setForecastPoints(res.points);
        setSummary(res.summary);
        setBenchmarks(res.benchmarks);
      } catch (err) {
        console.error('Error fetching forecast:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchForecast();
  }, [horizon, selectedHouseId, selectedApplianceId]);

  if (isLoading || !summary) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={4} />
        <LoadingSkeleton type="chart" />
      </div>
    );
  }

  const horizonLabels = {
    '1h': 'Next 1 Hour',
    '6h': 'Next 6 Hours',
    '24h': 'Next 24 Hours',
    '7d': 'Next 7 Days',
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Filter and Horizon Controller */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Energy Consumption Forecast
            </h2>
            <Badge variant="blue" size="xs">
              Model: XGBoost (Example)
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Predictive load curve with 95% confidence intervals and peak interval anticipation
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Horizon Selector */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-medium">
            {(['1h', '6h', '24h', '7d'] as const).map((h) => (
              <button
                key={h}
                onClick={() => setHorizon(h)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  horizon === h
                    ? 'bg-white text-emerald-700 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {horizonLabels[h]}
              </button>
            ))}
          </div>

          {/* Target Appliance Filter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedApplianceId}
              onChange={(e) => setSelectedApplianceId(e.target.value)}
              className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer"
            >
              <option value="all">Whole Household</option>
              <option value="app_dishwasher">Dishwasher Only</option>
              <option value="app_fridge">Refrigerator Only</option>
              <option value="app_washing_machine">Washing Machine Only</option>
              <option value="app_heat_pump">HVAC Heating / AC</option>
            </select>
          </div>
        </div>
      </div>

      {/* 1. FORECAST SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Expected Demand"
          value={summary.expectedConsumptionKWh}
          unit="kWh"
          subtitle={`Forecasted for ${summary.horizon}`}
          icon={<Zap className="w-4 h-4 text-emerald-600" />}
          highlightColor="emerald"
        />

        <StatCard
          title="Expected Peak Window"
          value={summary.expectedPeakPeriod}
          subtitle={`Peak Probability: ${summary.peakProbability}%`}
          icon={<Clock className="w-4 h-4 text-rose-600" />}
          badgeText="High Tariff"
          badgeVariant="rose"
          highlightColor="rose"
        />

        <StatCard
          title="Forecast Confidence"
          value={`${summary.confidenceScore}%`}
          subtitle={`R² Score: ${summary.r2Score} • MAE: ${summary.mae} kWh`}
          icon={<ShieldCheck className="w-4 h-4 text-sky-600" />}
          badgeText="High Accuracy"
          badgeVariant="blue"
          highlightColor="blue"
        />

        <StatCard
          title="Evaluated ML Model"
          value={summary.modelName}
          subtitle="Trained on REFIT time-series dataset"
          icon={<Cpu className="w-4 h-4 text-purple-600" />}
          badgeText="Candidate Baseline"
          badgeVariant="purple"
        />
      </div>

      {/* 2. MAIN INTERACTIVE FORECAST CHART */}
      <Card
        title={`Forward Forecast: ${horizonLabels[horizon]}`}
        subtitle="Solid line depicts actual historical readings; dashed line illustrates ML regression forecast with shaded 95% confidence interval band."
      >
        <ForecastChart
          data={forecastPoints}
          horizonLabel={horizonLabels[horizon]}
          peakThreshold={1.8}
        />
      </Card>

      {/* 3. ACADEMIC MODEL BENCHMARK TABLE */}
      <Card
        title="Machine Learning Model Comparison & Benchmarking"
        subtitle="Empirical performance evaluation across multiple time-series algorithms on REFIT household datasets"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Model Architecture</th>
                <th className="py-3 px-4">Model Type</th>
                <th className="py-3 px-4">MAE (kWh)</th>
                <th className="py-3 px-4">RMSE (kWh)</th>
                <th className="py-3 px-4">R² Coefficient</th>
                <th className="py-3 px-4">Inference Latency</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Academic Assessment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {benchmarks.map((bm, idx) => (
                <tr
                  key={idx}
                  className={`hover:bg-slate-50/70 transition-colors ${
                    bm.status === 'selected' ? 'bg-emerald-50/40 font-medium' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                    {bm.name}
                    {bm.status === 'selected' && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        Selected Candidate
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{bm.modelType}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{bm.mae}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-700">{bm.rmse}</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-emerald-700">{bm.r2}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{bm.inferenceTimeMs} ms</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        bm.status === 'selected'
                          ? 'emerald'
                          : bm.status === 'evaluated'
                          ? 'blue'
                          : 'slate'
                      }
                      size="xs"
                    >
                      {bm.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 text-[11px] leading-snug max-w-xs">
                    {bm.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              <strong>Note on ML Selection:</strong> XGBoost Regressor is designated as the example candidate baseline. Final algorithm selection will occur after complete multi-household cross-validation in the research thesis.
            </span>
          </span>
        </div>
      </Card>
    </div>
  );
};
