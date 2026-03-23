import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useWallet } from '../hooks/useWallet.js';
import { useBankAccounts } from '../hooks/useBankAccounts.js';
import { useTransactions } from '../hooks/useTransactions.js';
import { Toast } from '../components/ui/Toast.jsx';

function getErrorMessage(err) {
  const fromApi = err?.response?.data?.error;
  if (typeof fromApi === 'string') return fromApi;
  if (err?.message) return err.message;
  return 'Something went wrong';
}

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const wallet = useWallet();
  const bankAccounts = useBankAccounts();
  const transactions = useTransactions();

  const [isDepositOpen, setDepositOpen] = useState(false);
  const [isWithdrawOpen, setWithdrawOpen] = useState(false);
  const [isAddBankOpen, setAddBankOpen] = useState(false);
  const [bankAccountToDelete, setBankAccountToDelete] = useState(null);

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const showToast = useCallback((message, variant = 'error') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, variant });
    toastTimer.current = setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, 4200);
  }, []);

  const openDeposit = useCallback(() => {
    setWithdrawOpen(false);
    setAddBankOpen(false);
    setBankAccountToDelete(null);
    setDepositOpen(true);
  }, []);

  const openWithdraw = useCallback(() => {
    setDepositOpen(false);
    setAddBankOpen(false);
    setBankAccountToDelete(null);
    setWithdrawOpen(true);
  }, []);

  const openAddBank = useCallback(() => {
    setDepositOpen(false);
    setWithdrawOpen(false);
    setBankAccountToDelete(null);
    setAddBankOpen(true);
  }, []);

  const openDeleteBank = useCallback((account) => {
    setDepositOpen(false);
    setWithdrawOpen(false);
    setAddBankOpen(false);
    setBankAccountToDelete(account ?? null);
  }, []);

  const closeAll = useCallback(() => {
    setDepositOpen(false);
    setWithdrawOpen(false);
    setAddBankOpen(false);
    setBankAccountToDelete(null);
  }, []);

  const deposit = useCallback(
    async (payload) => {
      const res = await wallet.deposit(payload);
      await transactions.refetch();
      return res;
    },
    [wallet, transactions]
  );

  const withdraw = useCallback(
    async (payload) => {
      const res = await wallet.withdraw(payload);
      await transactions.refetch();
      return res;
    },
    [wallet, transactions]
  );

  const deleteBankAccount = useCallback(
    async (id) => {
      const res = await bankAccounts.removeAccount(id);
      await transactions.refetch();
      return res;
    },
    [bankAccounts, transactions]
  );

  const lastErrRef = useRef('');

  useEffect(() => {
    if (!wallet.error && !bankAccounts.error && !transactions.error) {
      lastErrRef.current = '';
    }
  }, [wallet.error, bankAccounts.error, transactions.error]);

  useEffect(() => {
    const err = wallet.error || bankAccounts.error || transactions.error;
    if (!err) return;
    const msg = getErrorMessage(err);
    if (msg === lastErrRef.current) return;
    lastErrRef.current = msg;
    showToast(msg, 'error');
  }, [wallet.error, bankAccounts.error, transactions.error, showToast]);

  const value = useMemo(
    () => ({
      ...wallet,
      deposit,
      withdraw,
      bankAccounts,
      transactions,
      deleteBankAccount,
      isDepositOpen,
      isWithdrawOpen,
      isAddBankOpen,
      bankAccountToDelete,
      openDeposit,
      openWithdraw,
      openAddBank,
      openDeleteBank,
      closeAll,
      showToast,
    }),
    [
      wallet,
      deposit,
      withdraw,
      bankAccounts,
      transactions,
      deleteBankAccount,
      isDepositOpen,
      isWithdrawOpen,
      isAddBankOpen,
      bankAccountToDelete,
      openDeposit,
      openWithdraw,
      openAddBank,
      openDeleteBank,
      closeAll,
      showToast,
    ]
  );

  return (
    <WalletContext.Provider value={value}>
      {children}
      {toast ? <Toast message={toast.message} variant={toast.variant} onDismiss={() => setToast(null)} /> : null}
    </WalletContext.Provider>
  );
}

export function useWalletContext() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error('useWalletContext must be used within WalletProvider');
  }
  return ctx;
}
