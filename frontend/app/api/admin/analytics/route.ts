import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { queryOne } from '@/lib/db';

export async function GET(request: NextRequest) {
    const authResult = await requireAdmin(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    try {
        // Total users
        const totalUsersResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM users'
        );
        const totalUsers = totalUsersResult?.count || 0;

        // Total API calls
        const totalCallsResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM usage_logs'
        );
        const totalApiCalls = totalCallsResult?.count || 0;

        // Total active API keys
        const activeKeysResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM api_keys WHERE is_active = 1'
        );
        const activeApiKeys = activeKeysResult?.count || 0;

        // Error rate
        const errorResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM usage_logs WHERE status_code >= 400'
        );
        const errorCount = errorResult?.count || 0;
        const errorRate = totalApiCalls > 0 ? (errorCount / totalApiCalls) * 100 : 0;

        // Success rate
        const successResult = queryOne<{ count: number }>(
            'SELECT COUNT(*) as count FROM usage_logs WHERE status_code = 200'
        );
        const successCount = successResult?.count || 0;
        const successRate = totalApiCalls > 0 ? (successCount / totalApiCalls) * 100 : 0;

        return NextResponse.json({
            totalUsers,
            totalApiCalls,
            activeApiKeys,
            errorRate: Math.round(errorRate * 10) / 10,
            successRate: Math.round(successRate * 10) / 10
        });

    } catch (error: any) {
        console.error('Admin analytics error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
