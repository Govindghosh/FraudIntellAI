import mongoose, { Schema, Document } from 'mongoose';

export interface IRiskProfile extends Document {
    userId: string;
    totalScore: number;
    factors: {
        behaviorScore: number;
        networkScore: number;
        transactionScore: number;
    };
    lastEvaluated: Date;
    flags: string[];
}

const RiskProfileSchema: Schema = new Schema({
    userId: { type: String, required: true, unique: true },
    totalScore: { type: Number, default: 0 },
    factors: {
        behaviorScore: { type: Number, default: 0 },
        networkScore: { type: Number, default: 0 },
        transactionScore: { type: Number, default: 0 }
    },
    lastEvaluated: { type: Date, default: Date.now },
    flags: [{ type: String }]
});

export const RiskProfile = mongoose.model<IRiskProfile>('RiskProfile', RiskProfileSchema);
