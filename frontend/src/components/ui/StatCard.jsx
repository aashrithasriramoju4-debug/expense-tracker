export default function StatCard({ label, value, sub, icon, trend, trendUp, color = 'indigo' }) {
  const colorMap = {
    indigo: { icon: 'bg-primary-50 text-primary-600', trend: trendUp ? 'text-accent-600' : 'text-red-500' },
    green:  { icon: 'bg-green-50 text-green-600',     trend: trendUp ? 'text-accent-600' : 'text-red-500' },
    purple: { icon: 'bg-purple-50 text-purple-600',   trend: trendUp ? 'text-accent-600' : 'text-red-500' },
    red:    { icon: 'bg-red-50 text-red-600',         trend: 'text-red-500' },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <div className="card p-5 hover:shadow-card-hover transition-shadow duration-200 animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.icon}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-semibold flex items-center gap-0.5 ${c.trend}`}>
            {trendUp
              ? <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg>
              : <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" /></svg>
            }
            {trend}
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}
