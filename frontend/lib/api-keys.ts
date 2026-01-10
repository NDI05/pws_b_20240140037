import { randomBytes } from 'crypto';
import { execute, queryOne } from './db';
import { APIKey } from '@/types/database';

export function generateApiKey(): string {
    // Generate a secure 64-character API key
    const key = 'sk-' + randomBytes(32).toString('hex');
    return key;
}

export function getKeyPrefix(key: string): string {
    return key.substring(0, 8);
}

export async function incrementUsage(keyId: string): Promise<void> {
    execute(
        `UPDATE api_keys 
     SET usage_count = usage_count + 1, 
         last_used = datetime('now') 
     WHERE id = ?`,
        [keyId]
    );
}

export async function validateApiKey(key: string): Promise<APIKey | null> {
    const apiKey = queryOne<APIKey>(
        `SELECT * FROM api_keys 
     WHERE key = ? AND is_active = 1`,
        [key]
    );

    if (!apiKey) {
        return null;
    }

    // Check usage limit
    if (apiKey.usage_limit > 0 && apiKey.usage_count >= apiKey.usage_limit) {
        return null;
    }

    // Check expiration
    if (apiKey.expires_at) {
        const expiresAt = new Date(apiKey.expires_at);
        if (expiresAt < new Date()) {
            return null;
        }
    }

    return apiKey;
}
