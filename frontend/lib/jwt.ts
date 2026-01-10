import jwt from 'jsonwebtoken';
import { User } from '@/types/database';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production-use-openssl-rand-hex-32';
const JWT_EXPIRES_IN = '24h';

export interface JWTPayload {
    userId: string;
    email: string;
    role: string;
}

export function generateToken(user: User): string {
    const payload: JWTPayload = {
        userId: user.id,
        email: user.email,
        role: user.role
    };

    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): JWTPayload | null {
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
        return decoded;
    } catch (error) {
        return null;
    }
}

export function getUserFromToken(token: string): JWTPayload | null {
    return verifyToken(token);
}
