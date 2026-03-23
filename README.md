# WalletOS Dashboard

Production-style full-stack dashboard for wallet balances, bank accounts, and transactions.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Recharts, Axios  
- **Backend:** Node.js, Express, SQLite via `better-sqlite3`  
- **Mock user:** Alicia Koch (no authentication)

## Prerequisites

- Node.js 18+  
- npm

## Project layout

```
wallet-dashboard/
├── client/    # React app (Vite)
└── server/    # Express API + SQLite
```

## Backend

From the `wallet-dashboard` directory:

```bash
cd server
npm install
node db/seed.js
node index.js
```

The API listens on **http://localhost:5000**. CORS is enabled for **http://localhost:5173**.

### API overview

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/wallets` | List wallets |
| GET | `/api/wallets/:id` | Single wallet |
| GET | `/api/wallet/dashboard` | Total balance (USD), referral/bonus stats |
| GET | `/api/wallet/chart-data` | Chart points (date + balance) |
| POST | `/api/wallet/deposit` | Body: `wallet_id`, `amount`, `currency`, `note` — `currency` must match the wallet’s currency |
| POST | `/api/wallet/withdraw` | Same shape; rejects overdraft; `currency` must match the wallet’s currency |
| GET | `/api/bank-accounts` | List bank accounts |
| POST | `/api/bank-accounts` | Create account |
| DELETE | `/api/bank-accounts/:id` | Remove account |
| GET | `/api/transactions` | Query: `limit`, `offset`, `type` |

The SQLite file is created at `server/db/walletos.db`. If you change the schema, delete `walletos.db` and run `node db/seed.js` again.

## Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173**.

### Scripts

- `npm run dev` — development server  
- `npm run build` — production build  
- `npm run lint` — ESLint  

## Environment

The client uses `http://localhost:5000/api` as the API base URL (see `client/src/services/api.js`). To point elsewhere, change `baseURL` or use a Vite env variable.

### Deployment notes

For **Vercel** deploy the `client` directory and set:

```bash
VITE_API_BASE_URL=https://your-render-service.onrender.com/api
```

For **Render** deploy the `server` directory and set:

```bash
ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
SQLITE_DB_PATH=/var/data/walletos.db
AUTO_SEED=true
```

If you use SQLite on Render, mount a **persistent disk** at `/var/data`. Without a persistent disk, the database can reset on restart or redeploy.

## License

Private / assignment use.
