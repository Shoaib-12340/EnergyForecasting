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
} from 'recharts';
import { ApplianceData } from '../../types';

interface ApplianceBarChartProps {
  appliances: ApplianceData[];
  onSelectAppliance?: (appliance: ApplianceData) => void;
}

const colors = [
  '#059669', // Emerald (Dishwasher)
  '#0284c7', // Sky blue (Fridge)
  '#6366f1', // Indigo (Washing machine)
  '#8b5cf6', // Violet (TV)
  '#f59e0b', // Amber (Microwave)
  '#06b6d4', // Cyan (Heat Pump)
  '#64748b', // Slate (Other)
];

export const ApplianceBarChart: React.FC<ApplianceBarChartProps> = ({
  appliances,
  onSelectAppliance,
}) => {
  const sorted = [...appliances].sort((a, b) => b.consumptionKWh - a.consumptionKWh);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const app: ApplianceData = payload[0].payload;
      return (
        <div className="bg-slate-900/95 text-white text-xs p-3 rounded-xl shadow-xl border border-slate-700/80 backdrop-blur-xs min-w-[180px]">
          <div className="font-semibold text-slate-200 border-b border-slate-700/80 pb-1 mb-1.5 flex items-center justify-between">
            <span>{app.name}</span>
            <span className="text-[10px] bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded">
              Rank #{app.rank}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-400">Consumption:</span>
              <span className="font-bold text-emerald-400">{app.consumptionKWh} kWh</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Household Share:</span>
              <span className="font-bold text-slate-200">{app.percentage}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Average Draw:</span>
              <span className="text-slate-200">{app.averageWatts} W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Status:</span>
              <span className="capitalize text-slate-300">{app.status}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sorted}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis
              type="number"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val} kWh`}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#475569"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={110}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.6)' }} />
            <Bar
              dataKey="consumptionKWh"
              radius={[0, 6, 6, 0]}
              onClick={(entry) => onSelectAppliance && onSelectAppliance(entry as any)}
              className="cursor-pointer"
            >
              {sorted.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
        {sorted.slice(0, 3).map((app, idx) => (
          <div key={app.id} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: colors[idx] }} />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-800 truncate">{app.name}</p>
              <p className="text-[11px] text-slate-500 font-semibold">{app.consumptionKWh} kWh ({app.percentage}%)</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
