import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { HourlyEnergyReading } from '../../types';

interface PeakAnalysisChartProps {
  hourlyData: HourlyEnergyReading[];
}

export const PeakAnalysisChart: React.FC<PeakAnalysisChartProps> = ({ hourlyData }) => {
  return (
    <div className="w-full">
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val}k`}
            />
            <Tooltip
              formatter={(val: any, name: any, item: any) => [
                `${val} kWh ${item.payload.isPeak ? '(PEAK HOUR)' : ''}`,
                'Consumption',
              ]}
              contentStyle={{
                backgroundColor: '#0f172a',
                borderRadius: '0.75rem',
                color: '#fff',
                fontSize: '12px',
                border: 'none',
              }}
            />
            <ReferenceLine y={1.8} stroke="#f43f5e" strokeDasharray="3 3" />
            <Bar dataKey="actualKWh" radius={[4, 4, 0, 0]}>
              {hourlyData.map((entry, index) => (
                <Cell
                  key={`peak-${index}`}
                  fill={entry.isPeak ? '#f43f5e' : entry.actualKWh > 1.2 ? '#f59e0b' : '#10b981'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-center gap-6 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          Normal (Off-Peak)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          Moderate Load
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          Peak Window (18:00 – 21:00)
        </span>
      </div>
    </div>
  );
};
