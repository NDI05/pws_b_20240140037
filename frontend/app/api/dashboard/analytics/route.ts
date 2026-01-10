import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { query } from '@/lib/db';

interface UsageByDate {
    date: string;
    count: number;
}

export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        // Get usage by date for last 30 days
        const usageByDate = query<UsageByDate>(
            `SELECT DATE(created_at) as date, COUNT(*) as count
       FROM usage_logs
       WHERE user_id = ? AND created_at >= datetime('now', '-30 days')
       GROUP BY DATE(created_at)
       ORDER BY date DESC`,
            [user.id]
        );

        // Get top keywords
        const topKeywords = query<{ keyword: string; count: number }>(
            `SELECT keyword, COUNT(*) as count
       FROM usage_logs
       WHERE user_id = ? AND keyword IS NOT NULL
       GROUP BY keyword
       ORDER BY count DESC
       LIMIT 10`,
            [user.id]
        );

        return NextResponse.json({
            usageByDate,
            topKeywords
        });

    } catch (error: any) {
        console.error('Analytics error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
