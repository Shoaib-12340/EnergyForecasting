import React, { useEffect, useState } from 'react';
import {
  History,
  Calendar,
  Download,
  Zap,
  TrendingUp,
  BarChart2,
  CheckCircle2,
  Filter,
  FileSpreadsheet,
  AlertCircle,
} from 'lucide-react';
import { apiService } from '../services/api';
import { HistoricalRecord } from '../types';
import { Card } from '../components/common/Card';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useNotification } from '../context/NotificationContext';

export const HistoryPage: React.FC = () => {
  const [records, setRecords] = useState<HistoricalRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterPeriod, setFilterPeriod] = useState<'all' | '7days' | '14days'>('all');
  const [isExporting, setIsExporting] = useState(false);

  const { addToast } = useNotification();

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const res = await apiService.getHistoricalRecords();
        setRecords(res);
      } catch (err) {
        console.error('Error loading history:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleExportCSV = () => {
    setIsExporting(true);
    setTimeout(() => {
      // Build mock CSV string
      const headers = ['Date', 'Actual kWh', 'Predicted kWh', 'Variance kWh', 'Error %', 'Cost ($)', 'Top Appliance', 'Peak Period'];
      const rows = records.map((r) => [
        r.date,
        r.actualKWh,
        r.predictedKWh,
        r.varianceKWh,
        `${r.errorPct}%`,
        r.cost.toFixed(2),
        `"${r.topAppliance}"`,
        `"${r.peakPeriod}"`,
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `energyiq_history_refit_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      addToast({
        title: 'Export Completed',
        message: 'Historical records exported to CSV successfully.',
        type: 'success',
      });
    }, 400);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={4} />
        <LoadingSkeleton type="chart" />
        <LoadingSkeleton type="table" />
      </div>
    );
  }

  const displayedRecords = filterPeriod === '7days' ? records.slice(0, 7) : records;

  const totalActual = displayedRecords.reduce((sum, r) => sum + r.actualKWh, 0);
  const totalCost = displayedRecords.reduce((sum, r) => sum + r.cost, 0);
  const avgError = (displayedRecords.reduce((sum, r) => sum + r.errorPct, 0) / displayedRecords.length).toFixed(1);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Controller Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Historical Consumption & Forecast Audit
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Review past electricity meter records, model accuracy residuals, and export datasets
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
          {/* Period selector */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-medium">
            <button
              onClick={() => setFilterPeriod('7days')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                filterPeriod === '7days'
                  ? 'bg-white text-emerald-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Past 7 Days
            </button>
            <button
              onClick={() => setFilterPeriod('all')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                filterPeriod === 'all'
                  ? 'bg-white text-emerald-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Records
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            isLoading={isExporting}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={handleExportCSV}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* 1. HISTORICAL KPI STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Historical Total Load"
          value={totalActual.toFixed(1)}
          unit="kWh"
          subtitle={`Over ${displayedRecords.length} recorded days`}
          icon={<Zap className="w-4 h-4 text-emerald-600" />}
          highlightColor="emerald"
        />

        <StatCard
          title="Historical Energy Cost"
          value={`$${totalCost.toFixed(2)}`}
          subtitle="Cumulative utility billing"
          icon={<Zap className="w-4 h-4 text-sky-600" />}
          highlightColor="blue"
        />

        <StatCard
          title="Mean Forecast Error (MAPE)"
          value={`${avgError}%`}
          subtitle="Average residual variance"
          icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
          badgeText="High Precision"
          badgeVariant="emerald"
        />

        <StatCard
          title="Logged Audit Events"
          value={displayedRecords.length}
          subtitle="Daily smart-meter records"
          icon={<Calendar className="w-4 h-4 text-slate-600" />}
        />
      </div>

      {/* 2. FORECAST VS ACTUAL RESIDUAL VALIDATION CHART */}
      <Card
        title="Historical Validation: Actual vs Machine Learning Forecast"
        subtitle="Comparing verified daily smart-meter consumption with pre-inference model predictions"
      >
        <div className="h-72 sm:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={[...displayedRecords].reverse()}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="date"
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
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{ fontSize: '11px', paddingBottom: '12px' }}
              />
              <Bar
                dataKey="actualKWh"
                name="Actual Usage (kWh)"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />
              <Line
                type="monotone"
                dataKey="predictedKWh"
                name="ML Predicted (kWh)"
                stroke="#0284c7"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#0284c7' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* 3. HISTORICAL AUDIT LOG TABLE */}
      <Card
        title="Historical Consumption & Validation Log"
        subtitle="Detailed tabular log of daily energy volumes, highest draw appliance, and peak windows"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Actual (kWh)</th>
                <th className="py-3 px-4">Predicted (kWh)</th>
                <th className="py-3 px-4">Variance</th>
                <th className="py-3 px-4">Error %</th>
                <th className="py-3 px-4">Cost ($)</th>
                <th className="py-3 px-4">Highest Consumer</th>
                <th className="py-3 px-4">Peak Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{rec.date}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-700">{rec.actualKWh} kWh</td>
                  <td className="py-3.5 px-4 font-medium text-sky-700">{rec.predictedKWh} kWh</td>
                  <td className="py-3.5 px-4 font-mono text-slate-600">
                    {rec.varianceKWh > 0 ? `+${rec.varianceKWh}` : rec.varianceKWh} kWh
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                      {rec.errorPct}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">${rec.cost.toFixed(2)}</td>
                  <td className="py-3.5 px-4 text-slate-700 font-medium">{rec.topAppliance}</td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{rec.peakPeriod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
