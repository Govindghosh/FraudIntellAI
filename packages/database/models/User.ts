import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    externalId: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, any>;
}

const UserSchema: Schema = new Schema({
    externalId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    metadata: { type: Object, default: {} }
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', UserSchema);
