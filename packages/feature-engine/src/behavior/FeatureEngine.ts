import { BehaviorData } from '@fraud/shared';

export class FeatureEngine {
    /**
     * Converts raw behavioral data into a feature vector for ML
     */
    static buildTypingVector(data: BehaviorData) {
        const { typingSpeed = 0, typingRhythm = [] } = data;

        // Simple normalization
        const rhythmMean = typingRhythm.length > 0
            ? typingRhythm.reduce((a: number, b: number) => a + b, 0) / typingRhythm.length
            : 0;

        return {
            speed: typingSpeed,
            rhythmMean,
            rhythmCount: typingRhythm.length
        };
    }

    static behavioralConsistencyScore(currentVector: any, historyVector: any): number {
        // Calculate Euclidean distance or Cosine similarity
        return 0.95; // Placeholder
    }

    static cancellationRatio(totalTrades: number, cancelledTrades: number): number {
        if (totalTrades === 0) return 0;
        return cancelledTrades / totalTrades;
    }
}
