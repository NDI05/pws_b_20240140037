import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { query } from '@/lib/db';
import { RecentActivity } from '@/types/database';

export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        const activities = query<RecentActivity>(
            `SELECT endpoint, keyword, status_code, response_time, created_at
       FROM usage_logs 
       WHERE user_id = ? 
       ORDER BY created_at DESC 
       LIMIT 10`,
            [user.id]
        );

        return NextResponse.json(activities);

    } catch (error: any) {
        console.error('Recent activity error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
