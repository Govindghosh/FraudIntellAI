import { Router } from 'express';
import axios from 'axios';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const RISK_ENGINE_URL = process.env.RISK_ENGINE_URL || 'http://localhost:8001';

// Get risk assessment for a user
router.get('/:userId', authMiddleware, async (req: AuthRequest, res) => {
    const { userId } = req.params;
    try {
        // In a real scenario, we would aggregate data from DB first
        // For now, proxying a request to the Risk Engine
        const response = await axios.post(`${RISK_ENGINE_URL}/predict`, {
            user_id: userId,
            user_data: { transaction_risk: 0.2 },
            graph_data: { is_in_ring: false },
            behavior_data: { deviation: 0.1 }
        });

        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to fetch risk assessment' });
    }
});

// Assessment for a specific transaction
router.post('/transaction', authMiddleware, async (req: AuthRequest, res) => {
    const { senderId, receiverId, amount } = req.body;
    try {
        const response = await axios.post(`${RISK_ENGINE_URL}/predict`, {
            user_id: senderId,
            user_data: { transaction_risk: amount > 1000 ? 0.8 : 0.2 },
            payload: { receiverId, amount }
        });

        res.json(response.data);
    } catch (error: any) {
        res.status(500).json({ error: 'Failed to assess transaction risk' });
    }
});

export default router;
