import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { HourlyEnergyReading, DailyEnergyReading } from '../../types';

interface EnergyLineChartProps {
  hourlyData: HourlyEnergyReading[];
  daily7DaysData: DailyEnergyReading[];
  daily30DaysData: DailyEnergyReading[];
  initialRange?: 'today' | '7days' | '30days';
}

export const EnergyLineChart: React.FC<EnergyLineChartProps> = ({
  hourlyData,
  daily7DaysData,
  daily30DaysData,
  initialRange = 'today',
}) => {
  const [timeRange, setTimeRange] = useState<'today' | '7days' | '30days'>(initialRange);

  let currentData: any[] = hourlyData;
  let xKey = 'time';
  let xLabel = 'Hour of Day';

  if (timeRange === '7days') {
    currentData = daily7DaysData;
    xKey = 'day';
    xLabel = 'Day of Week';
  } else if (timeRange === '30days') {
    currentData = daily30DaysData;
    xKey = 'date';
    xLabel = 'Date (August 2026)';
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 text-white text-xs p-3 rounded-xl shadow-xl border border-slate-700/80 backdrop-blur-xs min-w-[170px]">
          <div className="font-semibold text-slate-200 border-b border-slate-700/80 pb-1.5 mb-2">
            {timeRange === 'today' ? `Time: ${label}` : `Date: ${data.date || label}`}
          </div>
          <div className="space-y-1.5">
            {data.actualKWh !== undefined && (
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Actual:
                </span>
                <span className="font-bold">{data.actualKWh} kWh</span>
              </div>
            )}
            {data.predictedKWh !== undefined && (
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-sky-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  Forecast:
                </span>
                <span className="font-bold">{data.predictedKWh} kWh</span>
              </div>
            )}
            {data.cost !== undefined && (
              <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-800 text-slate-400">
                <span>Est. Cost:</span>
                <span className="text-slate-200">${data.cost.toFixed(2)}</span>
              </div>
            )}
            {data.isPeak && (
              <div className="mt-1 text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded text-center font-medium">
                ⚡ Peak Tariff Window
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h4 className="text-sm font-semibold text-slate-800">Energy Consumption Profile</h4>
          <p className="text-xs text-slate-500">Actual smart-meter readings vs machine learning forecast</p>
        </div>

        {/* Time range pill buttons */}
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200/70 text-xs font-medium">
          <button
            onClick={() => setTimeRange('today')}
            className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
              timeRange === 'today'
                ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Today (24h)
          </button>
          <button
            onClick={() => setTimeRange('7days')}
            className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
              timeRange === '7days'
                ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeRange('30days')}
            className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
              timeRange === '30days'
                ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Chart container */}
      <div className="h-72 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={currentData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey={xKey}
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
              tickMargin={8}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val}k`}
              tickMargin={8}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', paddingBottom: '12px' }}
            />
            <Area
              type="monotone"
              dataKey="actualKWh"
              name="Actual Usage (kWh)"
              stroke="#059669"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#emeraldGradient)"
              activeDot={{ r: 5, fill: '#059669', stroke: '#ffffff', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="predictedKWh"
              name="Forecast (kWh)"
              stroke="#0284c7"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              activeDot={{ r: 4, fill: '#0284c7' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
        <span>X-Axis: {xLabel}</span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          Peak Window: 18:00 – 21:00
        </span>
      </div>
    </div>
  );
};
