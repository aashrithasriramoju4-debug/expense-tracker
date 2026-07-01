import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer,
} from 'recharts';
import { CATEGORIES } from '../constants/categories';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-xl shadow-lg">
      <p className="font-semibold">{payload[0].name}</p>
      <p className="text-gray-300">₹{Number(payload[0].value).toLocaleString('en-IN')}</p>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
    {payload.map(entry => {
      const cat = CATEGORIES[entry.value] || CATEGORIES.other;
      return (
        <span key={entry.value} className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: entry.color }} />
          {cat.emoji} {cat.label}
        </span>
      );
    })}
  </div>
);

export default function Charts({ expenses }) {
  const catTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const data = Object.entries(catTotals).map(([name, value]) => ({
    name,
    value,
    color: CATEGORIES[name]?.color || '#6B7280',
  }));

  if (!data.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      {/* Pie chart */}
      <div className="card p-5">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h4>
        <div className="flex justify-center">
          <PieChart width={220} height={200}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx={110}
              cy={95}
              innerRadius={50}
              outerRadius={85}
              paddingAngle={3}
              animationBegin={0}
              animationDuration={800}
            >
              {data.map(entry => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </div>
        <CustomLegend payload={data.map(d => ({ value: d.name, color: d.color }))} />
      </div>

      {/* Bar chart */}
      <div className="card p-5">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Amount Breakdown</h4>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barSize={28} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => CATEGORIES[v]?.emoji || v}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(79,70,229,0.05)', radius: 8 }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} animationBegin={0} animationDuration={800}>
              {data.map(entry => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}