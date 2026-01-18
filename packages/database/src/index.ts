import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load env vars if not already loaded (useful for scripts/testing)
dotenv.config({ path: path.join(__dirname, '../../../../.env') });

export const connectMongo = async () => {
    const uri = process.env.MONGODB_URI;
    const dbName = process.env.DB_NAME || 'fraud_intel';

    if (!uri) {
        throw new Error('MONGODB_URI is not defined in environment variables');
    }

    try {
        await mongoose.connect(uri, {
            dbName: dbName,
        });
        console.log(`Successfully connected to MongoDB: ${dbName}`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};

export * from '../models/User';
export * from '../models/Transaction';
export * from '../models/RiskProfile';
export * from '../models/Device';
