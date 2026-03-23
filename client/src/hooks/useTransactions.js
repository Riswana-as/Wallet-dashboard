import { useCallback, useEffect, useState } from 'react';
import * as api from '../services/api.js';

const DEFAULT_PARAMS = Object.freeze({ limit: 20, offset: 0 });

export function useTransactions(initialParams = DEFAULT_PARAMS) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getTransactions({ limit: 20, offset: 0, ...params });
      setTransactions(data);
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    refetch().catch(() => {});
  }, [refetch]);

  return {
    items: transactions,
    loading,
    error,
    refetch,
    setParams,
  };
}
