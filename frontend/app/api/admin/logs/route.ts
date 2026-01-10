import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { query } from '@/lib/db';
import { UsageLog } from '@/types/database';

export async function GET(request: NextRequest) {
    const authResult = await requireAdmin(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '50');
        const offset = (page - 1) * limit;

        const logs = query<UsageLog>(
            `SELECT id, user_id, api_key_id, endpoint, method, keyword, status_code, response_time, data_points, error_message, ip_address, created_at
       FROM usage_logs 
       ORDER BY created_at DESC 
       LIMIT ? OFFSET ?`,
            [limit, offset]
        );

        return NextResponse.json({
            logs,
            page,
            limit
        });

    } catch (error: any) {
        console.error('Admin logs error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
