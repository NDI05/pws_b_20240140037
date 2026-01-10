import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';

export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    return NextResponse.json({
        user: {
            id: user.id,
            email: user.email,
            full_name: user.full_name,
            company: user.company,
            role: user.role,
            is_active: user.is_active,
            created_at: user.created_at
        }
    });
}
