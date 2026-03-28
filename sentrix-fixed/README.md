# Sentrix — Real-Time Chargeback Fraud Detection

## Project Structure

```
sentrix/
├── backend/          ← Fraud detection engine (port 5000)
├── auth-backend/     ← Auth & admin oversight (port 3001)
└── frontend/         ← React dashboard (port 5173)
```

---

## Deployment Guide (Railway + Vercel)

### Step 1 — Deploy `backend/` (Fraud Engine) on Railway

1. Push `backend/` folder to a GitHub repo
2. Connect to Railway → New Project → Deploy from GitHub
3. Add these environment variables in Railway:
   ```
   INTERSWITCH_CLIENT_ID=your_client_id
   INTERSWITCH_CLIENT_SECRET=your_client_secret
   INTERSWITCH_BASE_URL=https://sandbox.interswitchng.com
   INTERSWITCH_MERCHANT_CODE=your_merchant_code
   USE_MOCK_DATA=true        ← change to false when you have real keys
   PORT=5000
   NODE_ENV=production
   ```
4. Note your deployed URL e.g. `https://sentrix-backend.railway.app`

### Step 2 — Deploy `auth-backend/` on Railway

1. Push `auth-backend/` to GitHub
2. New Railway project → deploy from GitHub
3. Add environment variables:
   ```
   PORT=3001
   NODE_ENV=production
   JWT_SECRET=your-long-random-secret-here
   FRONTEND_URL=https://your-frontend.vercel.app   ← fill after Step 3
   ```
4. Note your deployed URL e.g. `https://sentrix-auth.railway.app`

### Step 3 — Deploy `frontend/` on Vercel

1. Push `frontend/` to GitHub
2. Go to vercel.com → Import project
3. Add environment variables:
   ```
   VITE_AUTH_URL=https://sentrix-auth.railway.app
   VITE_API_URL=https://sentrix-backend.railway.app
   ```
4. Deploy. Note your Vercel URL.

### Step 4 — Update CORS

Go back to your `auth-backend` Railway project → update `FRONTEND_URL` to your Vercel URL → redeploy.

---

## Local Development

### Backend (Fraud Engine)
```bash
cd backend
cp .env.example .env
# Fill in .env
npm install
npm run dev
# Runs on http://localhost:5000
```

### Auth Backend
```bash
cd auth-backend
cp .env.example .env
# Fill in .env
npm install
npm run dev
# Runs on http://localhost:3001
```

### Frontend
```bash
cd frontend
cp .env.example .env
# Fill in .env with localhost URLs
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## Getting Interswitch Sandbox Credentials

1. Go to https://developer.interswitchgroup.com
2. Sign up / log in
3. Create a new app
4. Copy your Client ID, Client Secret, and Merchant Code
5. Set `USE_MOCK_DATA=false` in backend `.env`

Until you have credentials, `USE_MOCK_DATA=true` will run the app with realistic Nigerian demo data including pre-injected fraud patterns.

---

## API Endpoints

### Fraud Backend (port 5000)
| Endpoint | Description |
|----------|-------------|
| GET /health | Health check |
| GET /api/transactions | All transactions with risk scores |
| GET /api/transactions/summary | Dashboard stats |
| GET /api/transactions/flagged | Amber + red only |
| GET /api/transactions/merchants | Per-merchant risk profiles |

### Auth Backend (port 3001)
| Endpoint | Description |
|----------|-------------|
| POST /api/auth/signup | Register |
| POST /api/auth/login | Login |
| POST /api/auth/logout | Logout |
| GET /api/admin/dashboard | Admin overview |
| GET /api/admin/sessions | Active sessions |
| GET /api/admin/logs | Activity logs |
| GET /api/admin/security-stats | Security stats |
