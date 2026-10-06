import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Calendar, TrendingUp } from 'lucide-react';
import type { DailyRevenuePoint } from '@/types/analytics';
import { useCurrency } from '@/hooks/useCurrency';

interface DailyRevenueChartProps {
  data: DailyRevenuePoint[];
  monthName: string;
}

export const DailyRevenueChart: React.FC<DailyRevenueChartProps> = ({ data, monthName }) => {
  const { formatPrice } = useCurrency();

  const totalMonthRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);

  return (
    <div className="p-6 rounded-3xl bg-white border border-[#ece6d9] shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8069bf]">
            <Calendar className="w-4 h-4 text-[#8069bf]" />
            <span>{monthName} Daily Revenue Pace</span>
          </div>
          <h3 className="text-lg font-bold text-[#1F1B26]">Daily Confirmed Revenue</h3>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>MTD Total: {formatPrice(totalMonthRevenue)}</span>
        </div>
      </div>

      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8069bf" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8069bf" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f5" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#8c879a' }}
              interval="preserveStartEnd"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#8c879a' }}
              tickFormatter={(val) => `$${val >= 1000 ? `${val / 1000}k` : val}`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as DailyRevenuePoint;
                  return (
                    <div className="p-3 bg-slate-900 text-white rounded-xl shadow-xl text-xs space-y-1">
                      <p className="font-bold text-[#C9A74D]">{item.date}</p>
                      <p className="text-white font-semibold">
                        Revenue: {formatPrice(item.revenue)}
                      </p>
                      <p className="text-slate-400">Bookings: {item.bookings}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#8069bf"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
