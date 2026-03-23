import { Modal } from '../ui/Modal.jsx';
import { Button } from '../ui/Button.jsx';
import { useWalletContext } from '../../context/WalletContext.jsx';

export function DeleteBankAccountModal() {
  const { bankAccountToDelete, closeAll, deleteBankAccount, showToast } = useWalletContext();

  const onDelete = async () => {
    if (!bankAccountToDelete) return;

    try {
      await deleteBankAccount(bankAccountToDelete.id);
      showToast('Bank account removed.', 'success');
      closeAll();
    } catch (err) {
      const message = err?.response?.data?.error || err?.message || 'Could not remove bank account';
      showToast(message, 'error');
    }
  };

  return (
    <Modal
      open={Boolean(bankAccountToDelete)}
      title="Remove bank account"
      description="This action removes the linked account from the dashboard and should be used only when the funding rail is no longer active."
      onClose={closeAll}
      panelClassName="max-w-[520px]"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-4 text-sm leading-6 text-rose-100">
          <p className="font-semibold text-white">{bankAccountToDelete?.bank_name}</p>
          <p className="mt-2">Account holder: {bankAccountToDelete?.holder_name}</p>
          <p className="font-mono text-xs tracking-[0.24em] text-rose-100/80">
            ...{String(bankAccountToDelete?.account_number || '').slice(-4)}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={closeAll} className="sm:min-w-[120px]">
            Keep account
          </Button>
          <Button variant="danger" onClick={onDelete} className="sm:min-w-[170px]">
            Remove account
          </Button>
        </div>
      </div>
    </Modal>
  );
}
