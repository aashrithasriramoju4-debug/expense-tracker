import { useState } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../constants/categories';

function EmptyState() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
        </svg>
      </div>
      <p className="text-gray-500 font-medium">No expenses yet</p>
      <p className="text-gray-400 text-sm mt-1">Tap the <strong>+</strong> button to add your first expense</p>
    </div>
  );
}

export default function ExpenseList({ expenses, onDelete, onEdit }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await API.delete(`/expenses/${id}`);
      toast.success('Expense deleted');
      onDelete();
    } catch {
      toast.error('Could not delete expense');
    } finally {
      setDeletingId(null);
    }
  };

  if (!expenses.length) return <div className="card"><EmptyState /></div>;

  return (
    <div className="card overflow-hidden divide-y divide-gray-50">
      {expenses.map((e, idx) => {
        const cat = CATEGORIES[e.category] || CATEGORIES.other;
        const dateStr = new Date(e.date).toLocaleDateString('en-IN', {
          day: 'numeric', month: 'short', year: 'numeric',
        });
        const isDeleting = deletingId === e._id;

        return (
          <div
            key={e._id}
            className={`
              flex items-center gap-4 px-5 py-4 group hover:bg-gray-50/80 transition-all duration-200
              ${isDeleting ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}
            `}
            style={{ animationDelay: `${idx * 30}ms` }}
          >
            {/* Category badge */}
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 ${cat.bgClass}`}>
              {cat.emoji}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 text-sm truncate">{e.description}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-400">{dateStr}</span>
                <span className={`badge ${cat.bgClass} ${cat.textClass}`}>
                  {cat.emoji} {cat.label}
                </span>
              </div>
            </div>

            {/* Amount */}
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-gray-900 text-sm">
                -₹{Number(e.amount).toLocaleString('en-IN')}
              </p>
            </div>

            {/* Actions — visible on hover */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              {/* Edit */}
              <button
                onClick={() => onEdit(e)}
                className="p-2 rounded-xl hover:bg-primary-50 text-gray-300 hover:text-primary-600 transition-colors"
                title="Edit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" />
                </svg>
              </button>
              {/* Delete */}
              <button
                onClick={() => handleDelete(e._id)}
                disabled={isDeleting}
                className="p-2 rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors"
                title="Delete"
              >
                {isDeleting ? (
                  <svg className="w-4 h-4 animate-spin text-red-400" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
