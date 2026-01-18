import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
    senderId: string;
    receiverId: string;
    amount: number;
    currency: string;
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'FLAGGED';
    riskScore: number;
    timestamp: Date;
}

const TransactionSchema: Schema = new Schema({
    senderId: { type: String, required: true },
    receiverId: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    status: { type: String, enum: ['PENDING', 'COMPLETED', 'FAILED', 'FLAGGED'], default: 'PENDING' },
    riskScore: { type: Number, default: 0 },
    timestamp: { type: Date, default: Date.now }
});

export const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);
