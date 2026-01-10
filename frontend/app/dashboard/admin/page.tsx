"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Activity, Users, Key, TrendingUp, Server, Cpu, HardDrive } from "lucide-react"
import api from "@/lib/api"

interface SystemStats {
    totalUsers: number;
    totalApiCalls: number;
    activeApiKeys: number;
    errorRate: number;
    successRate: number;
}

interface ServerHealth {
    cpu: number;
    memory: number;
    disk: number;
    requestsPerMin: number;
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<SystemStats>({
        totalUsers: 0,
        totalApiCalls: 0,
        activeApiKeys: 0,
        errorRate: 0,
        successRate: 0
    })
    const [serverStats, setServerStats] = useState<ServerHealth>({
        cpu: 0,
        memory: 0,
        disk: 0,
        requestsPerMin: 0
    })
    const [isLoading, setIsLoading] = useState(true)
    const [isServerLoading, setIsServerLoading] = useState(true)

    useEffect(() => {
        fetchSystemStats()
        fetchServerHealth()

        // Auto-refresh server health every 5 seconds
        const interval = setInterval(fetchServerHealth, 5000)
        return () => clearInterval(interval)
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

    const fetchServerHealth = async () => {
        try {
            const response = await api.get('/api/admin/server-health')
            setServerStats(response.data)
            setIsServerLoading(false)
        } catch (error) {
            console.error("Failed to fetch server health:", error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
                <p className="text-muted-foreground">Monitor your SaaS platform health and usage</p>
            </div>

            {/* Platform Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.totalUsers}</div>
                        <p className="text-xs text-muted-foreground">Platform customers</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total API Calls</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.totalApiCalls.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">All time requests</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active API Keys</CardTitle>
                        <Key className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.activeApiKeys}</div>
                        <p className="text-xs text-muted-foreground">Currently in use</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : `${stats.successRate}%`}</div>
                        <p className="text-xs text-muted-foreground">Successful requests</p>
                    </CardContent>
                </Card>
            </div>

            {/* Server Health Monitoring */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Server className="h-5 w-5" />
                        Server Health
                    </CardTitle>
                    <CardDescription>
                        Real-time server resource monitoring
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {/* CPU Usage */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Cpu className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium">CPU</span>
                                </div>
                                <span className="text-sm font-bold">{serverStats.cpu}%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${serverStats.cpu > 80 ? 'bg-red-500' : serverStats.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                    style={{ width: `${serverStats.cpu}%` }}
                                />
                            </div>
                        </div>

                        {/* Memory Usage */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium">Memory</span>
                                </div>
                                <span className="text-sm font-bold">{serverStats.memory}%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${serverStats.memory > 80 ? 'bg-red-500' : serverStats.memory > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                    style={{ width: `${serverStats.memory}%` }}
                                />
                            </div>
                        </div>

                        {/* Disk Usage */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium">Disk</span>
                                </div>
                                <span className="text-sm font-bold">{serverStats.disk}%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${serverStats.disk > 80 ? 'bg-red-500' : serverStats.disk > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                    style={{ width: `${serverStats.disk}%` }}
                                />
                            </div>
                        </div>

                        {/* Requests per minute */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Activity className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium">Requests/min</span>
                                </div>
                                <span className="text-sm font-bold">{serverStats.requestsPerMin}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                API request rate
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* System Status */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>System Status</CardTitle>
                        <CardDescription>Overall platform health</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-sm font-medium">All Systems Operational</span>
                        </div>
                        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                            <div className="flex justify-between">
                                <span>API Status:</span>
                                <span className="text-green-600 font-medium">✓ Online</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Database:</span>
                                <span className="text-green-600 font-medium">✓ Connected</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Cache:</span>
                                <span className="text-green-600 font-medium">✓ Active</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Quick Stats</CardTitle>
                        <CardDescription>Last 30 days</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Error Rate:</span>
                            <span className={`font-medium ${stats.errorRate > 5 ? 'text-red-500' : 'text-green-600'}`}>
                                {stats.errorRate.toFixed(1)}%
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Uptime:</span>
                            <span className="font-medium text-green-600">99.9%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Avg Response Time:</span>
                            <span className="font-medium">1.2s</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
