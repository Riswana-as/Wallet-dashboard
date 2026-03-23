import { useCallback, useEffect, useState } from 'react';
import * as api from '../services/api.js';

export function useBankAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getBankAccounts();
      setAccounts(data);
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

  const addAccount = useCallback(
    async (payload) => {
      const res = await api.addBankAccount(payload);
      await refetch();
      return res;
    },
    [refetch]
  );

  const removeAccount = useCallback(
    async (id) => {
      const res = await api.deleteBankAccount(id);
      await refetch();
      return res;
    },
    [refetch]
  );

  return {
    accounts,
    loading,
    error,
    addAccount,
    removeAccount,
    refetch,
  };
}
