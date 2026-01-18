import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Global System Statistics
router.get('/overview', authMiddleware, async (req, res) => {
    try {
        res.json({
            bandwidth: "2.8 GB/s",
            clusters: 12401,
            precision: "99.9%",
            uptime: "99.99%",
            activeNodes: 450,
            threatLevel: "ELEVATED"
        });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

export default router;
