import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { requireAuth } from '@/lib/auth-helpers';
import { query, execute, queryOne } from '@/lib/db';
import { generateApiKey, getKeyPrefix } from '@/lib/api-keys';
import { APIKey } from '@/types/database';

// GET: List user's API keys
export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    const apiKeys = query<APIKey>(
        `SELECT id, user_id, key, name, key_prefix, usage_limit, usage_count, is_active, created_at, last_used, expires_at
     FROM api_keys 
     WHERE user_id = ?
    ORDER BY created_at DESC`,
        [user.id]
    );

    // Don't expose full keys, only prefixes
    const safeKeys = apiKeys.map(key => ({
        id: key.id,
        name: key.name,
        key_prefix: key.key_prefix,
        usage_limit: key.usage_limit,
        usage_count: key.usage_count,
        is_active: key.is_active,
        created_at: key.created_at,
        last_used: key.last_used,
        expires_at: key.expires_at
    }));

    return NextResponse.json(safeKeys);
}

// POST: Create new API key
export async function POST(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        const body = await request.json();
        const { name } = body;

        if (!name) {
            return NextResponse.json(
                { error: 'API key name is required' },
                { status: 400 }
            );
        }

        // Role-based limits
        const isAdmin = user.role === 'ADMIN';
        let usage_limit: number;

        if (isAdmin) {
            // Admin gets unlimited usage
            usage_limit = -1;
        } else {
            // Users get static limit
            usage_limit = 1000;

            // Check if user has reached key limit (max 3 keys)
            const keyCount = queryOne<{ count: number }>(
                'SELECT COUNT(*) as count FROM api_keys WHERE user_id = ?',
                [user.id]
            );

            if (keyCount && keyCount.count >= 3) {
                return NextResponse.json(
                    { error: 'Maximum 3 API keys allowed. Please delete an existing key first.' },
                    { status: 400 }
                );
            }
        }

        // Generate API key
        const key = generateApiKey();
        const keyPrefix = getKeyPrefix(key);
        const keyId = uuidv4();
        const now = new Date().toISOString();

        execute(
            `INSERT INTO api_keys(id, user_id, key, name, key_prefix, usage_limit, usage_count, is_active, created_at, last_used, expires_at)
VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [keyId, user.id, key, name, keyPrefix, usage_limit, 0, 1, now, null, null]
        );

        return NextResponse.json({
            id: keyId,
            name,
            key, // Only return full key on creation
            key_prefix: keyPrefix,
            usage_limit,
            usage_count: 0,
            is_active: true,
            created_at: now
        }, { status: 201 });

    } catch (error: any) {
        console.error('Create API key error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
