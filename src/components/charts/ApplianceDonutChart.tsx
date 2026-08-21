import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ApplianceData } from '../../types';

interface ApplianceDonutChartProps {
  appliances: ApplianceData[];
  totalKWh?: number;
}

const colors = [
  '#059669', // Emerald
  '#0284c7', // Sky blue
  '#6366f1', // Indigo
  '#8b5cf6', // Violet
  '#f59e0b', // Amber
  '#06b6d4', // Cyan
  '#94a3b8', // Slate
];

export const ApplianceDonutChart: React.FC<ApplianceDonutChartProps> = ({
  appliances,
  totalKWh = 18.6,
}) => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const app: ApplianceData = payload[0].payload;
      return (
        <div className="bg-slate-900/95 text-white text-xs p-2.5 rounded-xl shadow-xl border border-slate-700/80">
          <div className="font-semibold text-slate-200">{app.name}</div>
          <div className="text-emerald-400 font-bold mt-0.5">{app.consumptionKWh} kWh ({app.percentage}%)</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      <div className="h-56 sm:h-64 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={appliances}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={92}
              paddingAngle={3}
              dataKey="consumptionKWh"
            >
              {appliances.map((_, index) => (
                <Cell key={`donut-${index}`} fill={colors[index % colors.length]} stroke="#ffffff" strokeWidth={2} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</span>
          <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{totalKWh}</span>
          <span className="text-[11px] font-medium text-emerald-600">kWh</span>
        </div>
      </div>

      <div className="w-full flex flex-wrap justify-center gap-x-4 gap-y-2 mt-2 text-xs">
        {appliances.map((app, idx) => (
          <div key={app.id} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: colors[idx % colors.length] }} />
            <span className="text-slate-600">{app.name}</span>
            <span className="font-semibold text-slate-900">({app.percentage}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};
