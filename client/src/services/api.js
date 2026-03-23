import axios from 'axios';

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export async function getWallets() {
  const { data } = await api.get('/wallets');
  return data;
}

export async function getWalletById(id) {
  const { data } = await api.get(`/wallets/${id}`);
  return data;
}

export async function getWalletDashboard() {
  const { data } = await api.get('/wallet/dashboard');
  return data;
}

export async function getWalletChartData() {
  const { data } = await api.get('/wallet/chart-data');
  return data;
}

export async function deposit(body) {
  const { data } = await api.post('/wallet/deposit', body);
  return data;
}

export async function withdraw(body) {
  const { data } = await api.post('/wallet/withdraw', body);
  return data;
}

export async function getBankAccounts() {
  const { data } = await api.get('/bank-accounts');
  return data;
}

export async function addBankAccount(body) {
  const { data } = await api.post('/bank-accounts', body);
  return data;
}

export async function deleteBankAccount(id) {
  const { data } = await api.delete(`/bank-accounts/${id}`);
  return data;
}

export async function getTransactions(params = {}) {
  const { data } = await api.get('/transactions', { params });
  return data;
}
