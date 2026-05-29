'use client';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatRupiah } from '@/lib/utils';

const defaultData = [
  { nama: 'Sen', masuk: 0, keluar: 0 },
  { nama: 'Sel', masuk: 0, keluar: 0 },
  { nama: 'Rab', masuk: 0, keluar: 0 },
  { nama: 'Kam', masuk: 0, keluar: 0 },
  { nama: 'Jum', masuk: 0, keluar: 0 },
  { nama: 'Sab', masuk: 0, keluar: 0 },
  { nama: 'Min', masuk: 0, keluar: 0 },
];

interface CashflowChartProps {
  data?: typeof defaultData;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
        <p className="font-medium text-slate-700 mb-2">{label}</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-slate-500">{p.name === 'masuk' ? 'Uang Masuk' : 'Uang Keluar'}:</span>
            <span className="font-semibold">{formatRupiah(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function CashflowChart({ data = defaultData }: CashflowChartProps) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis
          dataKey="nama"
          tick={{ fontSize: 12, fill: '#94A3B8' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#94A3B8' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => v === 0 ? '0' : `${(v / 1000).toFixed(0)}rb`}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          formatter={(value) => value === 'masuk' ? 'Total Uang Masuk' : 'Total Uang Keluar'}
        />
        <Line
          type="monotone"
          dataKey="masuk"
          stroke="#10B981"
          strokeWidth={2.5}
          dot={{ r: 4, fill: '#10B981', strokeWidth: 0 }}
          activeDot={{ r: 6, fill: '#10B981' }}
          isAnimationActive
        />
        <Line
          type="monotone"
          dataKey="keluar"
          stroke="#EF4444"
          strokeWidth={2.5}
          dot={{ r: 4, fill: '#EF4444', strokeWidth: 0 }}
          activeDot={{ r: 6, fill: '#EF4444' }}
          isAnimationActive
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
