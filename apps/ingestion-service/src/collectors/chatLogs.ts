import { RawEvent, SYSTEM_CHANNELS } from '@fraud/shared';
import { publishEvent } from '../queue/producer';

export class BehaviorCollector {
    static async logChatPattern(event: RawEvent) {
        console.log(`[Ingestion] Chat pattern logged for user ${event.userId}`);
        await publishEvent(SYSTEM_CHANNELS.RISK_EVALUATION, event);
    }

    static async typingSpeedCapture(event: RawEvent) {
        const { typingSpeed } = event.behavior || {};
        console.log(`[Ingestion] Behavioral DNA Captured: ${typingSpeed} WPM`);
        await publishEvent(SYSTEM_CHANNELS.RISK_EVALUATION, event);
    }
}
