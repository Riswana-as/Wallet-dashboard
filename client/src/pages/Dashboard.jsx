import { Navbar } from '../components/layout/Navbar.jsx';
import { Sidebar } from '../components/layout/Sidebar.jsx';
import { TotalBalance } from '../components/dashboard/TotalBalance.jsx';
import { WalletChart } from '../components/dashboard/WalletChart.jsx';
import { BankAccounts } from '../components/dashboard/BankAccounts.jsx';
import { WalletAccounts } from '../components/dashboard/WalletAccounts.jsx';
import { TransactionHistory } from '../components/dashboard/TransactionHistory.jsx';
import { DepositModal } from '../components/modals/DepositModal.jsx';
import { WithdrawModal } from '../components/modals/WithdrawModal.jsx';
import { AddBankAccountModal } from '../components/modals/AddBankAccountModal.jsx';
import { DeleteBankAccountModal } from '../components/modals/DeleteBankAccountModal.jsx';

export function Dashboard() {
  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <div className="mx-auto flex max-w-[1480px]">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_420px] xl:gap-8">
            <div className="space-y-6">
              <section id="overview">
                <TotalBalance />
              </section>
              <section id="accounts" className="space-y-6">
                <BankAccounts />
                <WalletAccounts />
              </section>
            </div>

            <div id="activity" className="space-y-6">
              <WalletChart />
              <TransactionHistory />
            </div>
          </div>
        </main>
      </div>

      <DepositModal />
      <WithdrawModal />
      <AddBankAccountModal />
      <DeleteBankAccountModal />
    </div>
  );
}
