import { useCallback, useEffect, useState } from 'react';
import * as api from '../services/api.js';

export function useWallet() {
  const [wallets, setWallets] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const [monthChangePercent, setMonthChangePercent] = useState(0);
  const [referral, setReferral] = useState({ amount_usd: 0, change_percent: 0 });
  const [bonus, setBonus] = useState({ amount_usd: 0, change_percent: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [list, dash] = await Promise.all([api.getWallets(), api.getWalletDashboard()]);
      setWallets(list);
      setTotalBalance(dash.total_balance_usd ?? 0);
      setMonthChangePercent(dash.month_change_percent ?? 0);
      setReferral(dash.referral ?? { amount_usd: 0, change_percent: 0 });
      setBonus(dash.bonus ?? { amount_usd: 0, change_percent: 0 });
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch().catch(() => {});
  }, [refetch]);

  const deposit = useCallback(
    async (payload) => {
      const res = await api.deposit(payload);
      await refetch();
      return res;
    },
    [refetch]
  );

  const withdraw = useCallback(
    async (payload) => {
      const res = await api.withdraw(payload);
      await refetch();
      return res;
    },
    [refetch]
  );

  return {
    wallets,
    totalBalance,
    monthChangePercent,
    referral,
    bonus,
    loading,
    error,
    deposit,
    withdraw,
    refetch,
  };
}
