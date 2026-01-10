import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { queryOne, execute } from '@/lib/db';
import { APIKey } from '@/types/database';

// DELETE: Delete API key
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;
    const { id: keyId } = await params;

    // Verify ownership
    const apiKey = queryOne<APIKey>(
        'SELECT * FROM api_keys WHERE id = ? AND user_id = ?',
        [keyId, user.id]
    );

    if (!apiKey) {
        return NextResponse.json(
            { error: 'API key not found' },
            { status: 404 }
        );
    }

    execute('DELETE FROM api_keys WHERE id = ?', [keyId]);

    return NextResponse.json({ message: 'API key deleted successfully' });
}

// PUT: Update API key (toggle active status)
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;
    const { id: keyId } = await params;

    try {
        const body = await request.json();
        const { is_active } = body;

        // Verify ownership
        const apiKey = queryOne<APIKey>(
            'SELECT * FROM api_keys WHERE id = ? AND user_id = ?',
            [keyId, user.id]
        );

        if (!apiKey) {
            return NextResponse.json(
                { error: 'API key not found' },
                { status: 404 }
            );
        }

        if (typeof is_active === 'boolean') {
            execute(
                'UPDATE api_keys SET is_active = ? WHERE id = ?',
                [is_active ? 1 : 0, keyId]
            );
        }

        const updatedKey = queryOne<APIKey>(
            'SELECT * FROM api_keys WHERE id = ?',
            [keyId]
        );

        return NextResponse.json({
            id: updatedKey!.id,
            name: updatedKey!.name,
            key_prefix: updatedKey!.key_prefix,
            usage_limit: updatedKey!.usage_limit,
            usage_count: updatedKey!.usage_count,
            is_active: updatedKey!.is_active,
            created_at: updatedKey!.created_at,
            last_used: updatedKey!.last_used
        });

    } catch (error: any) {
        console.error('Update API key error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
