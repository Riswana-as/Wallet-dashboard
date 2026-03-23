import { Router } from 'express';
import {
  getBankAccounts,
  addBankAccount,
  deleteBankAccount,
} from '../controllers/bankAccountController.js';

const router = Router();

router.get('/bank-accounts', getBankAccounts);
router.post('/bank-accounts', addBankAccount);
router.delete('/bank-accounts/:id', deleteBankAccount);

export default router;
