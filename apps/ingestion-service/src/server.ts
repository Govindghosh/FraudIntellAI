import express from 'express';
import dotenv from 'dotenv';
import { initQueue } from './queue/producer';
import { UserActivityCollector } from './collectors/userActivity';
import { TransactionCollector } from './collectors/transactionLogs';
import { BehaviorCollector } from './collectors/chatLogs';
import { EventType } from '@fraud/shared';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Main Ingestion Endpoint
app.post('/collect', async (req, res) => {
    const event = req.body;

    try {
        // 1. Logic-based collection
        switch (event.type) {
            case EventType.LOGIN:
                await UserActivityCollector.logLogin(event);
                break;
            case EventType.TRANSACTION:
                await TransactionCollector.logTransaction(event);
                break;
            case EventType.CHAT_MESSAGE:
                await BehaviorCollector.logChatPattern(event);
                break;
            case EventType.DEVICE_STAMP:
                await UserActivityCollector.logDevice(event);
                break;
        }

        res.status(202).json({ status: 'Event processed and propagated' });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, async () => {
    await initQueue();
    console.log(`Ingestion Service 100% Online on port ${PORT}`);
});
