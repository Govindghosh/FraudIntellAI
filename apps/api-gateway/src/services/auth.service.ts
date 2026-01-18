import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const ACCESS_SECRET = process.env.ACCESS_SECRET || 'fallback_access_secret';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'fallback_refresh_secret';
const ACCESS_EXPIRY = process.env.ACCESS_EXPIRY || '15m';
const REFRESH_EXPIRY = process.env.REFRESH_EXPIRY || '7d';

export class AuthService {
    static async hashPassword(password: string): Promise<string> {
        return bcrypt.hash(password, 10);
    }

    static async comparePassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }

    static generateAccessToken(payload: object): string {
        return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRY });
    }

    static generateRefreshToken(payload: object): string {
        return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRY });
    }

    static verifyAccessToken(token: string): any {
        try {
            return jwt.verify(token, ACCESS_SECRET);
        } catch (error) {
            return null;
        }
    }

    static verifyRefreshToken(token: string): any {
        try {
            return jwt.verify(token, REFRESH_SECRET);
        } catch (error) {
            return null;
        }
    }
}
