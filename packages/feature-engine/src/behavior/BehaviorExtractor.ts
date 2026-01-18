export interface BehaviorLogs {
    keystrokeTimings: number[];
    clickCorridors: { x: number; y: number; t: number }[];
    scrollSpeed: number[];
}

export class BehaviorExtractor {
    static extractTypingRhythm(timings: number[]): { avg: number; stdDev: number } {
        if (timings.length === 0) return { avg: 0, stdDev: 0 };

        const deltas = [];
        for (let i = 1; i < timings.length; i++) {
            deltas.push(timings[i] - timings[i - 1]);
        }

        const avg = deltas.reduce((a, b) => a + b, 0) / deltas.length;
        const stdDev = Math.sqrt(deltas.map(d => Math.pow(d - avg, 2)).reduce((a, b) => a + b, 0) / deltas.length);

        return { avg, stdDev };
    }
}
