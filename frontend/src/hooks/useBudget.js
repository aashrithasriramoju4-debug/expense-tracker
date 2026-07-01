import { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

const DEFAULT_BUDGET = 20000;

/**
 * Persists monthly budget in localStorage keyed per user.
 * Returns { budget, setBudget }.
 */
export function useBudget() {
  const { user } = useAuth();
  const storageKey = `spendly_budget_${user?.id || 'default'}`;

  const [budget, setBudgetState] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      const parsed = stored ? Number(stored) : DEFAULT_BUDGET;
      return parsed > 0 ? parsed : DEFAULT_BUDGET;
    } catch {
      return DEFAULT_BUDGET;
    }
  });

  const setBudget = useCallback(
    (amount) => {
      const val = Math.max(1, Math.round(Number(amount)));
      try {
        localStorage.setItem(storageKey, String(val));
      } catch {
        // ignore storage errors
      }
      setBudgetState(val);
    },
    [storageKey]
  );

  return { budget, setBudget };
}
