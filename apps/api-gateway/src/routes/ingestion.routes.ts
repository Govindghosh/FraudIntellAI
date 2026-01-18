import { Router } from 'express';
import axios from 'axios';

const router = Router();
const INGESTION_SERVICE_URL = process.env.INGESTION_URL || 'http://localhost:3001';

// Proxy events to ingestion service
router.post('/collect', async (req, res) => {
    try {
        const response = await axios.post(`${INGESTION_SERVICE_URL}/collect`, req.body);
        res.status(response.status).json(response.data);
    } catch (error: any) {
        console.error('Ingestion Proxy Error:', error.message);
        res.status(500).json({ error: 'Failed to proxy event to ingestion service' });
    }
});

export default router;
