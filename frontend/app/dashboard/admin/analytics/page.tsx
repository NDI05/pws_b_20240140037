"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Activity, TrendingUp, AlertTriangle } from "lucide-react"
import api from "@/lib/api"

interface SystemStats {
    totalUsers: number;
    totalApiCalls: number;
    activeApiKeys: number;
    errorRate: number;
    successRate: number;
}

export default function AdminAnalyticsPage() {
    const [stats, setStats] = useState<SystemStats>({
        totalUsers: 0,
        totalApiCalls: 0,
        activeApiKeys: 0,
        errorRate: 0,
        successRate: 0
    })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchSystemStats()
    }, [])

    const fetchSystemStats = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/admin/analytics')
            setStats(response.data)
        } catch (error) {
            console.error("Failed to fetch system stats:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">System Analytics</h1>
                <p className="text-muted-foreground">Platform-wide performance and growth metrics</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.totalUsers}</div>
                        <p className="text-xs text-muted-foreground">Registered users</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total API Calls</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {isLoading ? '...' : stats.totalApiCalls.toLocaleString()}
                        </div>
                        <p className="text-xs text-muted-foreground">All time requests</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active API Keys</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.activeApiKeys}</div>
                        <p className="text-xs text-muted-foreground">Currently in use</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${stats.errorRate > 5 ? 'text-red-500' : 'text-green-600'}`}>
                            {isLoading ? '...' : `${stats.errorRate.toFixed(1)}%`}
                        </div>
                        <p className="text-xs text-muted-foreground">Failed requests</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>System Performance</CardTitle>
                        <CardDescription>Overall platform health metrics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Success Rate</span>
                            <span className="text-2xl font-bold text-green-600">
                                {stats.successRate.toFixed(1)}%
                            </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500"
                                style={{ width: `${stats.successRate}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                            <span>Excellent performance</span>
                            <span>{stats.totalApiCalls.toLocaleString()} total requests</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Quick Stats</CardTitle>
                        <CardDescription>Platform summary</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Total Users:</span>
                            <span className="text-sm font-medium">{stats.totalUsers}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Active Keys:</span>
                            <span className="text-sm font-medium">{stats.activeApiKeys}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Success Rate:</span>
                            <span className="text-sm font-medium text-green-600">{stats.successRate.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Error Rate:</span>
                            <span className={`text-sm font-medium ${stats.errorRate > 5 ? 'text-red-500' : 'text-green-600'}`}>
                                {stats.errorRate.toFixed(1)}%
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
