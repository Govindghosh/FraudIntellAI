import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Isolate a user/node from the network
router.post('/isolate', authMiddleware, async (req: AuthRequest, res) => {
    const { userId, reason } = req.body;
    try {
        console.log(`[Admin] Isolating user ${userId}. Reason: ${reason}`);
        // In real-world, this would update DB and notify risk engine
        res.json({ status: 'SUCCESS', message: `User ${userId} has been isolated.` });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to isolate user' });
    }
});

// Audit a specific event or risk score
router.get('/audit/:id', authMiddleware, async (req: AuthRequest, res) => {
    const { id } = req.params;
    try {
        res.json({
            id,
            timestamp: new Date(),
            factors: ["High velocity", "New device", "IP mismatch"],
            raw_data: { ip: "192.168.1.1", device: "XYZ-789" }
        });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch audit data' });
    }
});

// Clear all alerts (system wipe for demo)
router.post('/clear-alerts', authMiddleware, async (req, res) => {
    try {
        res.json({ status: 'SUCCESS', message: 'All system alerts cleared.' });
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to clear alerts' });
    }
});

export default router;
