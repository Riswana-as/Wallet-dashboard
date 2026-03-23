import { Router } from 'express';
import {
  getWallets,
  getWalletById,
  getDashboard,
  getChartData,
  deposit,
  withdraw,
} from '../controllers/walletController.js';

const router = Router();

router.get('/wallets', getWallets);
router.get('/wallet/dashboard', getDashboard);
router.get('/wallet/chart-data', getChartData);
router.get('/wallets/:id', getWalletById);
router.post('/wallet/deposit', deposit);
router.post('/wallet/withdraw', withdraw);

export default router;
