import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { ForecastPoint } from '../../types';

interface ForecastChartProps {
  data: ForecastPoint[];
  horizonLabel?: string;
  peakThreshold?: number;
}

export const ForecastChart: React.FC<ForecastChartProps> = ({
  data,
  horizonLabel = 'Next 24 Hours',
  peakThreshold = 1.8,
}) => {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const pt: ForecastPoint = payload[0].payload;
      return (
        <div className="bg-slate-900/95 text-white text-xs p-3 rounded-xl shadow-xl border border-slate-700/80 backdrop-blur-xs min-w-[190px]">
          <div className="font-semibold text-slate-200 border-b border-slate-700 pb-1 mb-2">
            Time: {label}
          </div>
          <div className="space-y-1.5">
            {pt.actualKWh !== null && (
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Historical Actual:
                </span>
                <span className="font-bold">{pt.actualKWh} kWh</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sky-400 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                ML Forecast:
              </span>
              <span className="font-bold">{pt.predictedKWh} kWh</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-800">
              <span>95% Confidence:</span>
              <span className="text-slate-300">
                [{pt.lowerBoundKWh} – {pt.upperBoundKWh}] kWh
              </span>
            </div>
            {pt.isPeakPredicted && (
              <div className="mt-1 text-[10px] bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded text-center font-semibold">
                ⚠️ High Peak Demand Predicted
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
      <div className="h-80 sm:h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 15, right: 15, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="time"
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
              tickFormatter={(val) => `${val} kWh`}
              tickMargin={8}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', paddingBottom: '16px' }}
            />

            {/* Reference peak line */}
            <ReferenceLine
              y={peakThreshold}
              stroke="#f59e0b"
              strokeDasharray="3 3"
              label={{
                value: 'Peak Alert Level (1.8 kWh)',
                position: 'insideTopLeft',
                fill: '#d97706',
                fontSize: 10,
                fontWeight: 600,
              }}
            />

            {/* Confidence Interval Upper bound area */}
            <Area
              type="monotone"
              dataKey="upperBoundKWh"
              name="95% Confidence Upper"
              stroke="transparent"
              fill="url(#confidenceBand)"
              legendType="none"
            />
            {/* Confidence Interval Lower bound */}
            <Area
              type="monotone"
              dataKey="lowerBoundKWh"
              name="95% Confidence Lower"
              stroke="transparent"
              fill="#ffffff"
              legendType="none"
            />

            {/* Historical Actual Line */}
            <Line
              type="monotone"
              dataKey="actualKWh"
              name="Actual Consumption"
              stroke="#059669"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#059669' }}
              connectNulls={false}
            />

            {/* Forecast Line */}
            <Line
              type="monotone"
              dataKey="predictedKWh"
              name="Forecasted Consumption"
              stroke="#0284c7"
              strokeWidth={2.5}
              strokeDasharray="5 5"
              dot={{ r: 3, fill: '#0284c7' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium text-slate-700">
            <span className="w-2.5 h-0.5 bg-emerald-600 inline-block" /> Actual Data
          </span>
          <span className="flex items-center gap-1.5 font-medium text-sky-700">
            <span className="w-2.5 h-0.5 bg-sky-600 border-b border-dashed inline-block" /> ML Forecast
          </span>
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <span className="w-3 h-3 bg-sky-100 border border-sky-300 rounded-xs inline-block" /> 95% Confidence Band
          </span>
        </div>
        <span className="text-[11px] text-slate-400">Horizon: {horizonLabel}</span>
      </div>
    </div>
  );
};
