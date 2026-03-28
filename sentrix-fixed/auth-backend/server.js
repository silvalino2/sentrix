import 'dotenv/config';
import express from 'express';
import corsPackage from 'cors';
import { authenticateToken, corsHeaders, rateLimit } from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// CORS — reads FRONTEND_URL from .env
app.use(corsHeaders);
app.use(corsPackage({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(rateLimit(100, 15 * 60 * 1000));

app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'Sentrix Auth Backend', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`\n  ╔════════════════════════════════════════╗`);
    console.log(`  ║   Sentrix Auth Backend Running         ║`);
    console.log(`  ║   Port: ${PORT}                           ║`);
    console.log(`  ╚════════════════════════════════════════╝\n`);
});

export default app;
