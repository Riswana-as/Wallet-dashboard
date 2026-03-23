import { useEffect, useMemo, useState } from 'react';
import { Modal } from '../ui/Modal.jsx';
import { Button } from '../ui/Button.jsx';
import { WalletPicker } from '../ui/WalletPicker.jsx';
import { formatCurrency } from '../../utils/formatters.js';
import { useWalletContext } from '../../context/WalletContext.jsx';

export function WithdrawModal() {
  const { isWithdrawOpen, closeAll, wallets, loading, withdraw, showToast } = useWalletContext();

  const [walletId, setWalletId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selected = useMemo(
    () => wallets.find((wallet) => String(wallet.id) === String(walletId)),
    [wallets, walletId]
  );

  useEffect(() => {
    if (!isWithdrawOpen) return;
    if (!wallets.length) {
      setWalletId('');
      return;
    }
    const exists = wallets.some((wallet) => String(wallet.id) === String(walletId));
    if (!walletId || !exists) setWalletId(String(wallets[0].id));
  }, [isWithdrawOpen, walletId, wallets]);

  useEffect(() => {
    if (!isWithdrawOpen) return;
    setAmount('');
    setNote('');
  }, [isWithdrawOpen]);

  const onSubmit = async (event) => {
    event.preventDefault();
    const parsedWalletId = Number(walletId);
    const parsedAmount = Number(amount);

    if (!selected) {
      showToast('Select a wallet.', 'error');
      return;
    }
    if (!parsedWalletId || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      showToast('Enter a valid amount.', 'error');
      return;
    }
    if (parsedAmount > Number(selected.balance)) {
      showToast('Cannot withdraw more than the available wallet balance.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await withdraw({
        wallet_id: parsedWalletId,
        amount: parsedAmount,
        currency: selected.currency,
        note: note.trim() || undefined,
      });
      showToast('Withdrawal completed successfully.', 'success');
      closeAll();
    } catch (err) {
      const message = err?.response?.data?.error || err?.message || 'Withdrawal failed';
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const disabled = submitting || loading || wallets.length === 0;

  return (
    <Modal
      open={isWithdrawOpen}
      title="Withdraw funds"
      description="Move funds out of a wallet. The request is validated against the available wallet balance."
      onClose={closeAll}
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <p className="mb-2 text-sm font-semibold text-white">Wallet</p>
          <WalletPicker
            wallets={wallets}
            value={walletId}
            onChange={setWalletId}
            disabled={disabled}
            loading={loading}
          />
          {selected ? (
            <p className="mt-3 text-sm text-slate-300">
              Available balance: <span className="font-mono text-white">{formatCurrency(selected.balance, selected.currency)}</span>
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="wd-amount" className="block text-sm font-medium text-slate-300">
              Amount
            </label>
            <input
              id="wd-amount"
              type="number"
              min="0"
              step="0.01"
              max={selected?.balance != null ? selected.balance : undefined}
              className="input-field mt-2 font-mono"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0.00"
              required
              disabled={disabled}
            />
          </div>

          <div>
            <label htmlFor="wd-currency" className="block text-sm font-medium text-slate-300">
              Currency
            </label>
            <input
              id="wd-currency"
              className="input-field mt-2 font-mono"
              value={selected?.currency || ''}
              disabled
              readOnly
            />
          </div>
        </div>

        <div>
          <label htmlFor="wd-note" className="block text-sm font-medium text-slate-300">
            Reference note
          </label>
          <textarea
            id="wd-note"
            rows={4}
            className="input-field mt-2 resize-none"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            disabled={disabled}
            placeholder="Optional withdrawal note"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={closeAll} className="sm:min-w-[120px]">
            Cancel
          </Button>
          <Button type="submit" className="sm:min-w-[170px]" disabled={disabled}>
            {submitting ? 'Processing...' : 'Confirm withdrawal'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
