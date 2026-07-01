import { useState, useEffect, useRef } from 'react';

const QUICK_AMOUNTS = [5000, 10000, 15000, 20000, 30000, 50000];

export default function BudgetEditor({ open, current, onSave, onClose }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setValue(String(current));
      setError('');
      // Focus after animation
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, current]);

  if (!open) return null;

  const handleSave = () => {
    const num = Number(value);
    if (!value || isNaN(num) || num <= 0) {
      setError('Please enter a valid budget amount');
      return;
    }
    if (num > 10000000) {
      setError('Budget cannot exceed ₹1 crore');
      return;
    }
    onSave(num);
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-3xl shadow-modal w-full max-w-sm animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900">Set Monthly Budget</h3>
              <p className="text-xs text-gray-400">Current: ₹{current.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Amount input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Monthly Budget Amount
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-500 font-semibold text-sm pointer-events-none">
                ₹
              </span>
              <input
                ref={inputRef}
                id="budget-amount-input"
                type="number"
                min="1"
                max="10000000"
                step="100"
                value={value}
                onChange={e => { setValue(e.target.value); setError(''); }}
                onKeyDown={handleKey}
                placeholder="e.g. 20000"
                className="input-field pl-8 text-lg font-semibold"
              />
            </div>
            {error && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </p>
            )}
          </div>

          {/* Quick select chips */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Quick select</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map(amt => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => { setValue(String(amt)); setError(''); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150
                    ${Number(value) === amt
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600'}`}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          {value && Number(value) > 0 && (
            <div className="bg-primary-50 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-xs text-primary-700 font-medium">New monthly budget</span>
              <span className="text-sm font-bold text-primary-700">
                ₹{Number(value).toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="btn-ghost flex-1 border border-gray-200"
            >
              Cancel
            </button>
            <button
              id="budget-save"
              type="button"
              onClick={handleSave}
              className="btn-primary flex-1"
            >
              Save Budget
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
