import express from 'express';
import dotenv from 'dotenv';
import { GraphClient } from './graphClient';
import { IdentityGraphBuilder } from './builders/identityGraph';
import { RingDetector } from './detectors/ringDetector';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

// Graph Analytics Endpoints
app.get('/detect/rings', async (req, res) => {
    const result = await RingDetector.detectSharedInfrastructureRings();
    res.json(result);
});

app.get('/detect/circular', async (req, res) => {
    const result = await RingDetector.detectCircularTransactions();
    res.json(result);
});

app.post('/link/identity', async (req, res) => {
    const { userId, ip, deviceId } = req.body;
    if (ip) await IdentityGraphBuilder.linkByIP(userId, ip);
    if (deviceId) await IdentityGraphBuilder.linkByDevice(userId, deviceId);
    res.json({ status: 'Identity linked in graph' });
});

app.listen(PORT, () => {
    console.log(`Graph Service 100% Online on port ${PORT}`);
});
