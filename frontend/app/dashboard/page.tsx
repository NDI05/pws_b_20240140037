"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BarChart3, Activity, Clock, CheckCircle } from "lucide-react"
import api from "@/lib/api"

interface DashboardStats {
    totalApiCalls: number;
    activeApiKeys: number;
    successRate: number;
    avgResponseTime: number;
}

interface RecentActivity {
    endpoint: string;
    keyword: string | null;
    status_code: number;
    response_time: number;
    created_at: string;
}

export default function DashboardPage() {
    const { user } = useAuth()
    const [stats, setStats] = useState<DashboardStats>({
        totalApiCalls: 0,
        activeApiKeys: 0,
        successRate: 0,
        avgResponseTime: 0
    })
    const [activity, setActivity] = useState<RecentActivity[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setIsLoading(true)
            const [statsRes, activityRes] = await Promise.all([
                api.get('/api/dashboard/stats'),
                api.get('/api/dashboard/activity')
            ])
            setStats(statsRes.data)
            setActivity(activityRes.data)
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {user?.full_name || 'User'}!</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total API Calls</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.totalApiCalls}</div>
                        <p className="text-xs text-muted-foreground">All time usage</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Keys</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.activeApiKeys}</div>
                        <p className="text-xs text-muted-foreground">Operational keys</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : `${stats.successRate}%`}</div>
                        <p className="text-xs text-muted-foreground">Successful requests</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : `${stats.avgResponseTime}s`}</div>
                        <p className="text-xs text-muted-foreground">Average latency</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                        Your latest API requests
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p className="text-sm text-muted-foreground">Loading...</p>
                    ) : activity.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No activity yet. Make your first API call!</p>
                    ) : (
                        <div className="space-y-2">
                            {activity.map((log, idx) => (
                                <div key={idx} className="flex items-center justify-between border-b pb-2 last:border-0">
                                    <div>
                                        <p className="text-sm font-medium">{log.keyword || log.endpoint}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {new Date(log.created_at).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-xs px-2 py-1 rounded ${log.status_code === 200 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                            {log.status_code}
                                        </span>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {log.response_time.toFixed(2)}s
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
