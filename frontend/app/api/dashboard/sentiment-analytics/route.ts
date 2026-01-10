import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { query } from '@/lib/db';

interface SentimentData {
    keyword: string;
    total_data: number;
    positive_count: number;
    negative_count: number;
    neutral_count: number;
    average_polarity: number;
    emotions: any;
    created_at: string;
}

export async function GET(request: NextRequest) {
    const authResult = await requireAuth(request);

    if (authResult instanceof NextResponse) {
        return authResult;
    }

    const { user } = authResult;

    try {
        // Get all sentiment analyses for this user (from usage logs to filter by user)
        // First, get API keys for this user
        const userKeys = query<{ id: string }>(
            'SELECT id FROM api_keys WHERE user_id = ?',
            [user.id]
        );

        if (!userKeys || userKeys.length === 0) {
            return NextResponse.json({
                sentimentTrends: [],
                emotionBreakdown: {},
                topKeywords: [],
                totalAnalyses: 0
            });
        }

        // Get usage logs with keywords for this user
        const usageLogs = query<{ keyword: string; created_at: string }>(
            `SELECT DISTINCT keyword, created_at 
       FROM usage_logs 
       WHERE user_id = ? AND keyword IS NOT NULL
       ORDER BY created_at DESC
       LIMIT 100`,
            [user.id]
        );

        if (!usageLogs || usageLogs.length === 0) {
            return NextResponse.json({
                sentimentTrends: [],
                emotionBreakdown: {},
                topKeywords: [],
                totalAnalyses: 0
            });
        }

        // Get unique keywords
        const keywords = [...new Set(usageLogs.map(log => log.keyword))];

        // Get sentiment analyses for these keywords
        const placeholders = keywords.map(() => '?').join(',');
        const sentimentData = query<SentimentData>(
            `SELECT keyword, total_data, positive_count, negative_count, neutral_count, 
              average_polarity, emotions, created_at
       FROM sentiment_analyses 
       WHERE keyword IN (${placeholders})
       ORDER BY created_at DESC`,
            keywords
        );

        if (!sentimentData || sentimentData.length === 0) {
            return NextResponse.json({
                sentimentTrends: [],
                emotionBreakdown: {},
                topKeywords: [],
                totalAnalyses: 0
            });
        }

        // Calculate emotion breakdown (aggregate all emotions)
        const emotionTotals: Record<string, number> = {};
        sentimentData.forEach(item => {
            if (item.emotions) {
                try {
                    const emotions = typeof item.emotions === 'string'
                        ? JSON.parse(item.emotions)
                        : item.emotions;

                    Object.entries(emotions).forEach(([emotion, count]) => {
                        emotionTotals[emotion] = (emotionTotals[emotion] || 0) + (count as number);
                    });
                } catch (e) {
                    console.error('Error parsing emotions:', e);
                }
            }
        });

        // Calculate sentiment trends (daily aggregation)
        const trends: Record<string, { positive: number; negative: number; neutral: number }> = {};
        sentimentData.forEach(item => {
            const date = new Date(item.created_at).toISOString().split('T')[0];
            if (!trends[date]) {
                trends[date] = { positive: 0, negative: 0, neutral: 0 };
            }
            trends[date].positive += item.positive_count;
            trends[date].negative += item.negative_count;
            trends[date].neutral += item.neutral_count;
        });

        // Convert trends to array
        const sentimentTrends = Object.entries(trends).map(([date, data]) => ({
            date,
            ...data
        })).sort((a, b) => a.date.localeCompare(b.date));

        // Get top keywords by total data
        const topKeywords = sentimentData
            .sort((a, b) => b.total_data - a.total_data)
            .slice(0, 10)
            .map(item => ({
                keyword: item.keyword,
                count: item.total_data,
                positive: item.positive_count,
                negative: item.negative_count,
                neutral: item.neutral_count
            }));

        return NextResponse.json({
            sentimentTrends,
            emotionBreakdown: emotionTotals,
            topKeywords,
            totalAnalyses: sentimentData.reduce((sum, item) => sum + item.total_data, 0)
        });

    } catch (error: any) {
        console.error('Analytics fetch error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
