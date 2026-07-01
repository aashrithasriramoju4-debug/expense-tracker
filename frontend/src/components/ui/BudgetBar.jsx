export default function BudgetBar({ spent, budget, onEdit }) {
  const raw = (spent / budget) * 100;
  const pct = Math.min(100, Math.round(raw));
  const over = raw > 100;

  // Dynamic colours
  const barColor =
    raw >= 100 ? 'bg-red-500' :
    raw >= 90  ? 'bg-red-400' :
    raw >= 70  ? 'bg-amber-400' :
    'bg-accent-500';

  const pctColor =
    raw >= 90 ? 'text-red-600' :
    raw >= 70 ? 'text-amber-600' :
    'text-accent-600';

  const trackColor =
    raw >= 90 ? 'bg-red-100' :
    raw >= 70 ? 'bg-amber-100' :
    'bg-gray-100';

  return (
    <div className="card p-5 animate-slide-up">
      {/* Row 1 — label + edit + percentage */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Budget Usage
          </p>
          {/* Edit button */}
          <button
            id="edit-budget-btn"
            onClick={onEdit}
            title="Edit budget"
            className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700
                       bg-primary-50 hover:bg-primary-100 px-2 py-0.5 rounded-lg transition-all duration-150"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" />
            </svg>
            Edit
          </button>
        </div>
        <span className={`text-xl font-extrabold tabular-nums ${pctColor}`}>
          {over ? `${Math.round(raw)}%` : `${pct}%`}
        </span>
      </div>

      {/* Row 2 — amounts */}
      <div className="flex items-baseline justify-between mb-3">
        <p className="text-sm font-semibold text-gray-800">
          ₹{spent.toLocaleString('en-IN')}
          <span className="text-gray-400 font-normal text-xs ml-1">spent</span>
        </p>
        <p className="text-xs text-gray-500">
          of <span className="font-semibold text-gray-700">₹{budget.toLocaleString('en-IN')}</span> budget
        </p>
      </div>

      {/* Progress bar */}
      <div className={`w-full h-3 ${trackColor} rounded-full overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor} ${over ? 'animate-pulse' : ''}`}
          style={{ width: `${Math.min(100, raw)}%` }}
        />
      </div>

      {/* Row 3 — remaining + alert */}
      <div className="flex items-center justify-between mt-2.5">
        <span className={`text-xs font-medium ${pctColor} flex items-center gap-1`}>
          {raw >= 100 ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Budget exceeded by ₹{(spent - budget).toLocaleString('en-IN')}!
            </>
          ) : raw >= 70 ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {Math.round(100 - raw)}% left — spend carefully
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-accent-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              You're on track! ₹{(budget - spent).toLocaleString('en-IN')} remaining
            </>
          )}
        </span>
      </div>
    </div>
  );
}
