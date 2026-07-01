import { useEffect, useState, useCallback, useRef } from 'react';
import API from '../api/axios';
import AddExpenseModal from '../components/AddExpense';
import ExpenseList from '../components/ExpenseList';
import Charts from '../components/Charts';
import StatCard from '../components/ui/StatCard';
import BudgetBar from '../components/ui/BudgetBar';
import BudgetEditor from '../components/ui/BudgetEditor';
import AppLayout from '../components/layout/AppLayout';
import { useBudget } from '../hooks/useBudget';
import toast from 'react-hot-toast';

const MONTHS = [
  'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec',
];

/* ── Alert thresholds ───────────────────────────── */
const ALERT_NONE     = 0;
const ALERT_WARN     = 1;   // >= 80%
const ALERT_CRITICAL = 2;   // >= 90%
const ALERT_EXCEEDED = 3;   // >= 100%

/* ── Icons ──────────────────────────────────────── */
const IconWallet = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75" />
  </svg>
);
const IconSpark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const IconList = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

export default function Dashboard() {
  const now = new Date();
  const [month, setMonth]             = useState(now.getMonth() + 1);
  const [year, setYear]               = useState(now.getFullYear());
  const [expenses, setExpenses]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [modalOpen, setModalOpen]     = useState(false);
  const [editData, setEditData]       = useState(null);
  const [budgetEditorOpen, setBudgetEditorOpen] = useState(false);
  const [activePage, setActivePage]   = useState('dashboard');

  /* ── Budget from localStorage ── */
  const { budget, setBudget } = useBudget();

  /* ── Alert level ref (prevents repeated toasts) ── */
  const alertLevelRef = useRef(ALERT_NONE);

  /* ── Fetch expenses ── */
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/expenses?month=${month}&year=${year}`);
      setExpenses(res.data);
    } catch (err) {
      if (err.response?.status === 401) toast.error('Session expired. Please login again.');
      else toast.error('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  /* ── Derived values ── */
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const left  = Math.max(0, budget - total);
  const raw   = total / budget;           // may exceed 1
  const pct   = Math.round(raw * 100);

  /* ── Budget alert toasts (only fires when level changes) ── */
  useEffect(() => {
    if (loading) return; // don't alert while loading

    let newLevel = ALERT_NONE;
    if (raw >= 1)    newLevel = ALERT_EXCEEDED;
    else if (raw >= 0.9) newLevel = ALERT_CRITICAL;
    else if (raw >= 0.8) newLevel = ALERT_WARN;

    if (newLevel > alertLevelRef.current) {
      if (newLevel === ALERT_EXCEEDED) {
        toast.error(`🚨 Budget exceeded! You're ₹${(total - budget).toLocaleString('en-IN')} over budget.`, {
          duration: 6000,
          style: { background: '#7F1D1D', color: '#FEE2E2' },
        });
      } else if (newLevel === ALERT_CRITICAL) {
        toast(`⚠️ You've used ${pct}% of your budget — almost there!`, {
          icon: '🔴',
          duration: 5000,
          style: { background: '#7C2D12', color: '#FFEDD5' },
        });
      } else if (newLevel === ALERT_WARN) {
        toast(`⚠️ You're at ${pct}% of your budget. Spend carefully!`, {
          icon: '🟡',
          duration: 5000,
          style: { background: '#78350F', color: '#FEF3C7' },
        });
      }
    }

    // Only update ref if level changed (don't reset to lower)
    if (newLevel !== alertLevelRef.current) {
      alertLevelRef.current = newLevel;
    }
  }, [pct, raw, loading, total, budget]);

  /* ── Reset alert level when month/budget changes ── */
  useEffect(() => {
    alertLevelRef.current = ALERT_NONE;
  }, [month, year, budget]);

  /* ── Budget save handler ── */
  const handleBudgetSave = (newBudget) => {
    setBudget(newBudget);
    toast.success(`Budget set to ₹${newBudget.toLocaleString('en-IN')} 💰`);
    // Reset alert so it re-evaluates against new budget
    alertLevelRef.current = ALERT_NONE;
  };

  /* ── Edit expense ── */
  const handleEdit = (expense) => {
    setEditData(expense);
    setModalOpen(true);
  };
  const handleModalClose = () => {
    setModalOpen(false);
    setEditData(null);
  };

  /* ── Month navigation ── */
  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  /* ── Stat card props ── */
  const budgetPctLeft = Math.max(0, 100 - Math.min(100, pct));
  const isCurrentMonth = month === now.getMonth() + 1 && year === now.getFullYear();

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      {/* Page header + month selector */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Overview</h2>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage your spending</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
          <button
            onClick={prevMonth}
            className="p-1 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <span className="text-sm font-semibold text-gray-800 w-28 text-center">
            {MONTHS[month - 1]} {year}
          </span>
          <button
            onClick={nextMonth}
            className="p-1 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <StatCard
          label="Total Spent"
          value={`₹${total.toLocaleString('en-IN')}`}
          sub={`${MONTHS[month - 1]} ${year}`}
          icon={<IconWallet />}
          trend={`${pct}% of budget`}
          trendUp={pct < 80}
          color="indigo"
        />
        <StatCard
          label="Budget Left"
          value={`₹${left.toLocaleString('en-IN')}`}
          sub={`${budgetPctLeft}% remaining`}
          icon={<IconSpark />}
          color={pct >= 100 ? 'red' : pct >= 80 ? 'indigo' : 'green'}
        />
        <StatCard
          label="Transactions"
          value={expenses.length}
          sub={isCurrentMonth ? 'this month' : `${MONTHS[month - 1]} ${year}`}
          icon={<IconList />}
          color="purple"
        />
      </div>

      {/* ── Budget bar (with edit button) ── */}
      <div className="mb-4">
        <BudgetBar
          spent={total}
          budget={budget}
          onEdit={() => setBudgetEditorOpen(true)}
        />
      </div>

      {/* ── Charts ── */}
      <Charts expenses={expenses} />

      {/* ── Expense list ── */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-gray-800">
            Recent Transactions
            {expenses.length > 0 && (
              <span className="ml-2 badge bg-gray-100 text-gray-500">{expenses.length}</span>
            )}
          </h3>
        </div>

        {loading ? (
          <div className="card divide-y divide-gray-50">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 animate-pulse">
                <div className="w-11 h-11 rounded-2xl bg-gray-100 flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 bg-gray-100 rounded w-2/3" />
                  <div className="h-3 bg-gray-100 rounded w-1/3" />
                </div>
                <div className="h-4 bg-gray-100 rounded w-16" />
              </div>
            ))}
          </div>
        ) : (
          <ExpenseList
            expenses={expenses}
            onDelete={fetchExpenses}
            onEdit={handleEdit}
          />
        )}
      </div>

      {/* ── FAB ── */}
      <button
        id="add-expense-fab"
        onClick={() => { setEditData(null); setModalOpen(true); }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 hover:bg-primary-700
                   text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200
                   flex items-center justify-center active:scale-90 z-30"
        title="Add Expense"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </button>

      {/* ── Modals ── */}
      <AddExpenseModal
        open={modalOpen}
        onClose={handleModalClose}
        onAdd={fetchExpenses}
        editData={editData}
      />
      <BudgetEditor
        open={budgetEditorOpen}
        current={budget}
        onSave={handleBudgetSave}
        onClose={() => setBudgetEditorOpen(false)}
      />
    </AppLayout>
  );
}