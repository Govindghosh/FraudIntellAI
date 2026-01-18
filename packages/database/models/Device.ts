import mongoose, { Schema, Document } from 'mongoose';

export interface IDevice extends Document {
    userId: string;
    deviceId: string;
    userAgent: string;
    screenResolution: string;
    isVpn: boolean;
    firstSeen: Date;
    lastSeen: Date;
}

const DeviceSchema: Schema = new Schema({
    userId: { type: String, required: true, index: true },
    deviceId: { type: String, required: true, index: true },
    userAgent: { type: String },
    screenResolution: { type: String },
    isVpn: { type: Boolean, default: false },
    firstSeen: { type: Date, default: Date.now },
    lastSeen: { type: Date, default: Date.now }
});

DeviceSchema.index({ userId: 1, deviceId: 1 }, { unique: true });

export const Device = mongoose.model<IDevice>('Device', DeviceSchema);
