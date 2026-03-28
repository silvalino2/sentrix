// ================================================
// SENTRIX API CLIENT
// Single source of truth for all API calls
// Both backends wired up correctly
// ================================================

const AUTH_URL = import.meta.env.VITE_AUTH_URL || 'http://localhost:3001';
const FRAUD_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getToken = () => localStorage.getItem('authToken');

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`,
});

// ---- AUTH API (port 3001) ----
export const authAPI = {
  login: (email, password) =>
    fetch(`${AUTH_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  signup: (name, email, password, confirmPassword) =>
    fetch(`${AUTH_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    }).then(r => r.json()),

  logout: () =>
    fetch(`${AUTH_URL}/api/auth/logout`, {
      method: 'POST',
      headers: authHeaders(),
    }).then(r => r.json()),

  me: () =>
    fetch(`${AUTH_URL}/api/auth/me`, {
      headers: authHeaders(),
    }).then(r => r.json()),
};

// ---- ADMIN API (port 3001) ----
export const adminAPI = {
  dashboard: () =>
    fetch(`${AUTH_URL}/api/admin/dashboard`, { headers: authHeaders() }).then(r => r.json()),
  sessions: () =>
    fetch(`${AUTH_URL}/api/admin/sessions`, { headers: authHeaders() }).then(r => r.json()),
  logs: () =>
    fetch(`${AUTH_URL}/api/admin/logs`, { headers: authHeaders() }).then(r => r.json()),
  securityStats: () =>
    fetch(`${AUTH_URL}/api/admin/security-stats`, { headers: authHeaders() }).then(r => r.json()),
};

// ---- FRAUD / TRANSACTIONS API (port 5000) ----
export const fraudAPI = {
  transactions: () =>
    fetch(`${FRAUD_URL}/api/transactions`).then(r => r.json()),
  summary: () =>
    fetch(`${FRAUD_URL}/api/transactions/summary`).then(r => r.json()),
  flagged: () =>
    fetch(`${FRAUD_URL}/api/transactions/flagged`).then(r => r.json()),
  merchants: () =>
    fetch(`${FRAUD_URL}/api/transactions/merchants`).then(r => r.json()),
  transaction: (ref) =>
    fetch(`${FRAUD_URL}/api/transactions/${ref}`).then(r => r.json()),
};
