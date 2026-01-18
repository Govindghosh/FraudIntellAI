import { RawEvent, SYSTEM_CHANNELS } from '@fraud/shared';
import { publishEvent } from '../queue/producer';

export class TransactionCollector {
    static async logTransaction(event: RawEvent) {
        const { amount, senderId, receiverId, currency = 'USD' } = event.payload;
        const ip = event.network?.ip || 'unknown';
        console.log(`[Ingestion] Transaction of ${amount} ${currency} from ${senderId} to ${receiverId} (Net: ${ip})`);

        // Broadcast for graph link builders and ML risk scoring
        await publishEvent(SYSTEM_CHANNELS.GRAPH_UPDATES, event);
        await publishEvent(SYSTEM_CHANNELS.RISK_EVALUATION, event);

        if (amount > 10000) {
            console.log(`[Ingestion ALERT] High value transaction: ${amount}`);
        }
    }

    static async trackRapidTransfers(userId: string) {
        // Velocity tracking logic
    }
}
