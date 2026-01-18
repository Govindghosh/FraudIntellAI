import { RawEvent } from '@fraud/shared';
import { publishEvent } from '../queue/producer';
import { SYSTEM_CHANNELS } from '@fraud/shared';

export class UserActivityCollector {
    static async logLogin(event: RawEvent) {
        console.log(`[Ingestion] Logging login for user: ${event.userId}`);

        // Broadcast to internal services for link analysis and scoring
        await publishEvent(SYSTEM_CHANNELS.GRAPH_UPDATES, event);
        await publishEvent(SYSTEM_CHANNELS.RISK_EVALUATION, event);
    }

    static async logDevice(event: RawEvent) {
        console.log(`[Ingestion] Device stamp collected: ${event.device.deviceId}`);
        await publishEvent(SYSTEM_CHANNELS.GRAPH_UPDATES, event);
    }

    static async detectVPN(ip: string): Promise<boolean> {
        return false; // Placeholder for IP intelligence
    }

    static async trackLocationJump(userId: string, newLat: number, newLon: number) {
        // Analytics logic
    }
}
