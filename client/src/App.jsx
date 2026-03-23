import { WalletProvider } from './context/WalletContext.jsx';
import { Dashboard } from './pages/Dashboard.jsx';

export default function App() {
  return (
    <WalletProvider>
      <Dashboard />
    </WalletProvider>
  );
}
