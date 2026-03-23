import { Router } from 'express';
import { getTransactions, getTransactionById } from '../controllers/transactionController.js';

const router = Router();

router.get('/transactions', getTransactions);
router.get('/transactions/:id', getTransactionById);

export default router;
