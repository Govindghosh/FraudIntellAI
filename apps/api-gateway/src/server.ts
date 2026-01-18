import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectMongo } from '@fraud/database';

// Route Imports
import userRoutes from './routes/user.routes';
import riskRoutes from './routes/risk.routes';
import graphRoutes from './routes/graph.routes';
import ingestionRoutes from './routes/ingestion.routes';
import adminRoutes from './routes/admin.routes';
import statsRoutes from './routes/stats.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectMongo().then(async () => {
    console.log('[API Gateway] Starting operator seeding...');
    // Seed default operator
    const { User, RiskProfile } = await import('@fraud/database');
    const { AuthService } = await import('./services/auth.service');
    const email = 'operator@fraud.ai';
    const existing = await User.findOne({ email });
    if (!existing) {
        console.log(`[API Gateway] Seeding operator: ${email}`);
        const hashedPassword = await AuthService.hashPassword('password123');
        const user = await User.create({
            email,
            externalId: 'OP-001',
            metadata: { password: hashedPassword }
        });
        await RiskProfile.create({ userId: user.externalId });
        console.log('✅ Default Operator Seeded: operator@fraud.ai / password123');
    } else {
        console.log(`[API Gateway] Operator already exists: ${email}`);
    }
}).catch(err => {
    console.error('Initial MongoDB connection failed:', err);
});

// Base Health Check
app.get('/health', (req, res) => {
    res.json({
        status: 'API Gateway is online',
        timestamp: new Date(),
        services: {
            ingestion: process.env.INGESTION_URL || 'http://localhost:3001',
            risk: process.env.RISK_ENGINE_URL || 'http://localhost:8001',
            graph: process.env.GRAPH_SERVICE_URL || 'http://localhost:3002'
        }
    });
});

// Registry of Routes
app.use('/api/users', userRoutes);
app.use('/api/risk', riskRoutes);
app.use('/api/graph', graphRoutes);
app.use('/api/events', ingestionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stats', statsRoutes);

// Error Handling Middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('[API Gateway Error]:', err.stack);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

app.listen(PORT, () => {
    console.log(`
  🚀 API Gateway 100% Operational
  📡 Listening on port ${PORT}
  🔗 API Base: http://localhost:${PORT}/api
  `);
});
