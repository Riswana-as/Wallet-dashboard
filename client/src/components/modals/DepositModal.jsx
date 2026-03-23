import { useEffect, useMemo, useState } from 'react';
import { Modal } from '../ui/Modal.jsx';
import { Button } from '../ui/Button.jsx';
import { WalletPicker } from '../ui/WalletPicker.jsx';
import { useWalletContext } from '../../context/WalletContext.jsx';

export function DepositModal() {
  const { isDepositOpen, closeAll, wallets, loading, deposit, showToast } = useWalletContext();

  const [walletId, setWalletId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selected = useMemo(
    () => wallets.find((wallet) => String(wallet.id) === String(walletId)),
    [wallets, walletId]
  );

  useEffect(() => {
    if (!isDepositOpen) return;
    if (!wallets.length) {
      setWalletId('');
      return;
    }
    const exists = wallets.some((wallet) => String(wallet.id) === String(walletId));
    if (!walletId || !exists) setWalletId(String(wallets[0].id));
  }, [isDepositOpen, walletId, wallets]);

  useEffect(() => {
    if (!isDepositOpen) return;
    setAmount('');
    setNote('');
  }, [isDepositOpen]);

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

    setSubmitting(true);
    try {
      await deposit({
        wallet_id: parsedWalletId,
        amount: parsedAmount,
        currency: selected.currency,
        note: note.trim() || undefined,
      });
      showToast('Deposit completed successfully.', 'success');
      closeAll();
    } catch (err) {
      const message = err?.response?.data?.error || err?.message || 'Deposit failed';
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const disabled = submitting || loading || wallets.length === 0;

  return (
    <Modal
      open={isDepositOpen}
      title="Deposit funds"
      description="Move funds into a selected wallet. Deposits are recorded in the wallet's native currency."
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dep-amount" className="block text-sm font-medium text-slate-300">
              Amount
            </label>
            <input
              id="dep-amount"
              type="number"
              min="0"
              step="0.01"
              className="input-field mt-2 font-mono"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0.00"
              required
              disabled={disabled}
            />
          </div>

          <div>
            <label htmlFor="dep-currency" className="block text-sm font-medium text-slate-300">
              Currency
            </label>
            <input
              id="dep-currency"
              className="input-field mt-2 font-mono"
              value={selected?.currency || ''}
              disabled
              readOnly
            />
          </div>
        </div>

        <div>
          <label htmlFor="dep-note" className="block text-sm font-medium text-slate-300">
            Reference note
          </label>
          <textarea
            id="dep-note"
            rows={4}
            className="input-field mt-2 resize-none"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            disabled={disabled}
            placeholder="Optional internal memo for this transfer"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={closeAll} className="sm:min-w-[120px]">
            Cancel
          </Button>
          <Button type="submit" className="sm:min-w-[160px]" disabled={disabled}>
            {submitting ? 'Processing...' : 'Confirm deposit'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
