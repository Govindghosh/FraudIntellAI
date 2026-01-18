import { Router } from 'express';
import axios from 'axios';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const GRAPH_SERVICE_URL = process.env.GRAPH_SERVICE_URL || 'http://localhost:3002';

// Get detected clusters/rings
router.get('/rings', authMiddleware, async (req, res) => {
    try {
        const response = await axios.get(`${GRAPH_SERVICE_URL}/detect/rings`);
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch fraud rings' });
    }
});

// Get circular transaction paths
router.get('/circular', authMiddleware, async (req, res) => {
    try {
        const response = await axios.get(`${GRAPH_SERVICE_URL}/detect/circular`);
        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch circular paths' });
    }
});

// Get network view for a specific node
router.get('/node/:id', authMiddleware, async (req, res) => {
    const { id } = req.params;
    try {
        // This would ideally hit a dedicated discovery endpoint in graph-service
        res.json({
            nodeId: id,
            neighbors: [],
            riskScore: 45,
            status: 'MONITORED'
        });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch node context' });
    }
});

export default router;
