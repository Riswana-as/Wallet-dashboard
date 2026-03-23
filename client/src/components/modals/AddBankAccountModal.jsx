import { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal.jsx';
import { Button } from '../ui/Button.jsx';
import { useWalletContext } from '../../context/WalletContext.jsx';

export function AddBankAccountModal() {
  const { isAddBankOpen, closeAll, bankAccounts, showToast } = useWalletContext();
  const { addAccount } = bankAccounts;

  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [initialBalance, setInitialBalance] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isAddBankOpen) return;
    setBankName('');
    setAccountNumber('');
    setHolderName('');
    setInitialBalance('');
  }, [isAddBankOpen]);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!bankName.trim() || !accountNumber.trim() || !holderName.trim()) {
      showToast('Bank name, account number, and holder name are required.', 'error');
      return;
    }

    const parsedBalance = initialBalance === '' ? 0 : Number(initialBalance);
    if (Number.isNaN(parsedBalance) || parsedBalance < 0) {
      showToast('Initial balance must be a valid positive number.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await addAccount({
        bank_name: bankName.trim(),
        account_number: accountNumber.trim(),
        holder_name: holderName.trim(),
        initial_balance: parsedBalance,
      });
      showToast('Bank account added successfully.', 'success');
      closeAll();
    } catch (err) {
      const message = err?.response?.data?.error || err?.message || 'Could not add account';
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={isAddBankOpen}
      title="Add bank account"
      description="Create a new linked bank account for wallet funding and withdrawals."
      onClose={closeAll}
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="bnk-name" className="block text-sm font-medium text-slate-300">
              Bank name
            </label>
            <input
              id="bnk-name"
              type="text"
              className="input-field mt-2"
              value={bankName}
              onChange={(event) => setBankName(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="bnk-acct" className="block text-sm font-medium text-slate-300">
              Account number
            </label>
            <input
              id="bnk-acct"
              type="text"
              className="input-field mt-2 font-mono"
              value={accountNumber}
              onChange={(event) => setAccountNumber(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="bnk-holder" className="block text-sm font-medium text-slate-300">
              Account holder
            </label>
            <input
              id="bnk-holder"
              type="text"
              className="input-field mt-2"
              value={holderName}
              onChange={(event) => setHolderName(event.target.value)}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="bnk-balance" className="block text-sm font-medium text-slate-300">
              Initial balance
            </label>
            <input
              id="bnk-balance"
              type="number"
              min="0"
              step="0.01"
              className="input-field mt-2 font-mono"
              value={initialBalance}
              onChange={(event) => setInitialBalance(event.target.value)}
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={closeAll} className="sm:min-w-[120px]">
            Cancel
          </Button>
          <Button type="submit" className="sm:min-w-[160px]" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save account'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
