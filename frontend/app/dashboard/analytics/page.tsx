"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Activity } from "lucide-react"
import api from "@/lib/api"

interface SentimentTrend {
    date: string;
    positive: number;
    negative: number;
    neutral: number;
}

interface TopKeyword {
    keyword: string;
    count: number;
    positive: number;
    negative: number;
    neutral: number;
}

interface AnalyticsData {
    sentimentTrends: SentimentTrend[];
    emotionBreakdown: Record<string, number>;
    topKeywords: TopKeyword[];
    totalAnalyses: number;
}

export default function AnalyticsPage() {
    const [data, setData] = useState<AnalyticsData>({
        sentimentTrends: [],
        emotionBreakdown: {},
        topKeywords: [],
        totalAnalyses: 0
    })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchAnalytics()
    }, [])

    const fetchAnalytics = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/dashboard/sentiment-analytics')
            setData(response.data)
        } catch (error) {
            console.error("Failed to fetch analytics:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const emotionColors: Record<string, string> = {
        joy: 'bg-yellow-500',
        sadness: 'bg-blue-500',
        anger: 'bg-red-500',
        fear: 'bg-purple-500',
        surprise: 'bg-pink-500',
        disgust: 'bg-green-500',
        neutral: 'bg-gray-500'
    }

    const totalEmotions = Object.values(data.emotionBreakdown).reduce((sum, val) => sum + val, 0)

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
                <p className="text-muted-foreground">Deep dive into your sentiment analysis metrics</p>
            </div>

            {/* Summary Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Analyses</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : data.totalAnalyses.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">Data points analyzed</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Keywords Tracked</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : data.topKeywords.length}</div>
                        <p className="text-xs text-muted-foreground">Unique keywords</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Emotions Detected</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : Object.keys(data.emotionBreakdown).length}</div>
                        <p className="text-xs text-muted-foreground">Different emotions</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Emotion Breakdown */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Emotion Breakdown</CardTitle>
                        <CardDescription>Distribution of detected emotions across all analyses</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading...</p>
                        ) : Object.keys(data.emotionBreakdown).length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No emotion data yet. Start analyzing keywords!</p>
                        ) : (
                            <div className="space-y-3">
                                {Object.entries(data.emotionBreakdown)
                                    .sort(([, a], [, b]) => b - a)
                                    .map(([emotion, count]) => {
                                        const percentage = totalEmotions > 0 ? (count / totalEmotions) * 100 : 0
                                        return (
                                            <div key={emotion} className="space-y-1">
                                                <div className="flex justify-between text-sm">
                                                    <span className="font-medium capitalize">{emotion}</span>
                                                    <span className="text-muted-foreground">{count} ({percentage.toFixed(1)}%)</span>
                                                </div>
                                                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full ${emotionColors[emotion] || 'bg-blue-500'}`}
                                                        style={{ width: `${percentage}%` }}
                                                    />
                                                </div>
                                            </div>
                                        )
                                    })}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Top Keywords */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Top Keywords</CardTitle>
                        <CardDescription>Most analyzed keywords with sentiment distribution</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading...</p>
                        ) : data.topKeywords.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No keywords analyzed yet</p>
                        ) : (
                            <div className="space-y-4">
                                {data.topKeywords.map((item, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="font-medium">{item.keyword}</span>
                                            <span className="text-sm text-muted-foreground">{item.count} posts</span>
                                        </div>
                                        <div className="flex gap-1 h-2 rounded-full overflow-hidden">
                                            <div
                                                className="bg-green-500"
                                                style={{ width: `${(item.positive / item.count) * 100}%` }}
                                                title={`Positive: ${item.positive}`}
                                            />
                                            <div
                                                className="bg-gray-400"
                                                style={{ width: `${(item.neutral / item.count) * 100}%` }}
                                                title={`Neutral: ${item.neutral}`}
                                            />
                                            <div
                                                className="bg-red-500"
                                                style={{ width: `${(item.negative / item.count) * 100}%` }}
                                                title={`Negative: ${item.negative}`}
                                            />
                                        </div>
                                        <div className="flex justify-between text-xs text-muted-foreground">
                                            <span className="text-green-600">+{item.positive}</span>
                                            <span className="text-gray-600">~{item.neutral}</span>
                                            <span className="text-red-600">-{item.negative}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Sentiment Trends */}
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Sentiment Overview</CardTitle>
                        <CardDescription>Overall sentiment distribution from all your analyses</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading...</p>
                        ) : data.topKeywords.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No sentiment data yet</p>
                        ) : (
                            <div className="space-y-4">
                                {/* Summary Stats */}
                                <div className="grid grid-cols-3 gap-4">
                                    {(() => {
                                        const totalPos = data.topKeywords.reduce((sum, k) => sum + k.positive, 0)
                                        const totalNeu = data.topKeywords.reduce((sum, k) => sum + k.neutral, 0)
                                        const totalNeg = data.topKeywords.reduce((sum, k) => sum + k.negative, 0)
                                        const total = totalPos + totalNeu + totalNeg

                                        return (
                                            <>
                                                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                                    <div className="text-2xl font-bold text-green-600">{totalPos}</div>
                                                    <div className="text-sm text-muted-foreground">Positive</div>
                                                    <div className="text-xs text-muted-foreground mt-1">
                                                        {total > 0 ? ((totalPos / total) * 100).toFixed(1) : 0}%
                                                    </div>
                                                </div>
                                                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                                    <div className="text-2xl font-bold text-gray-600">{totalNeu}</div>
                                                    <div className="text-sm text-muted-foreground">Neutral</div>
                                                    <div className="text-xs text-muted-foreground mt-1">
                                                        {total > 0 ? ((totalNeu / total) * 100).toFixed(1) : 0}%
                                                    </div>
                                                </div>
                                                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                                    <div className="text-2xl font-bold text-red-600">{totalNeg}</div>
                                                    <div className="text-sm text-muted-foreground">Negative</div>
                                                    <div className="text-xs text-muted-foreground mt-1">
                                                        {total > 0 ? ((totalNeg / total) * 100).toFixed(1) : 0}%
                                                    </div>
                                                </div>
                                            </>
                                        )
                                    })()}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
