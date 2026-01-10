import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './jwt';
import { queryOne } from './db';
import { User, UserRole } from '@/types/database';

export interface AuthenticatedRequest extends NextRequest {
    user?: User;
}

export async function requireAuth(request: NextRequest): Promise<{ user: User } | NextResponse> {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return NextResponse.json(
            { error: 'Missing or invalid authorization header' },
            { status: 401 }
        );
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    if (!payload) {
        return NextResponse.json(
            { error: 'Invalid or expired token' },
            { status: 401 }
        );
    }

    // Fetch user from database
    const user = queryOne<User>(
        'SELECT * FROM users WHERE id = ? AND is_active = 1',
        [payload.userId]
    );

    if (!user) {
        return NextResponse.json(
            { error: 'User not found or inactive' },
            { status: 401 }
        );
    }

    return { user };
}

export async function requireAdmin(request: NextRequest): Promise<{ user: User } | NextResponse> {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    if (user.role !== UserRole.ADMIN) {
        return NextResponse.json(
            { error: 'Admin access required' },
            { status: 403 }
        );
    }

    return { user };
}

export function getTokenFromRequest(request: NextRequest): string | null {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }

    return authHeader.substring(7);
}
