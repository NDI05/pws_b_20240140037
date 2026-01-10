import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { query, queryOne } from '@/lib/db';
import { DashboardStats, UsageLog } from '@/types/database';

export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        // Total API calls for this user
        const totalCallsResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM usage_logs WHERE user_id = ?',
            [user.id]
        );
        const totalApiCalls = totalCallsResult?.count || 0;

        // Active API keys count
        const activeKeysResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM api_keys WHERE user_id = ? AND is_active = 1',
            [user.id]
        );
        const activeApiKeys = activeKeysResult?.count || 0;

        // Success rate (status code 200)
        const successResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM usage_logs WHERE user_id = ? AND status_code = 200',
            [user.id]
        );
        const successCount = successResult?.count || 0;
        const successRate = totalApiCalls > 0 ? (successCount / totalApiCalls) * 100 : 0;

        // Average response time
        const avgTimeResult = queryOne<{ avg_time: number }>(
            'SELECT AVG(response_time) as avg_time FROM usage_logs WHERE user_id = ?',
            [user.id]
        );
        const avgResponseTime = avgTimeResult?.avg_time || 0;

        const stats: DashboardStats = {
            totalApiCalls,
            activeApiKeys,
            successRate: Math.round(successRate * 10) / 10, // Round to 1 decimal
            avgResponseTime: Math.round(avgResponseTime * 1000) / 1000 // Round to 3 decimals
        };

        return NextResponse.json(stats);

    } catch (error: any) {
        console.error('Dashboard stats error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
