"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CreditCard, TrendingUp, AlertCircle } from "lucide-react"
import api from "@/lib/api"

export default function UsagePage() {
    const { user } = useAuth()
    const [stats, setStats] = useState({
        totalApiCalls: 0,
        activeApiKeys: 0,
        successRate: 0,
        remainingQuota: 0
    })
    const [isLoading, setIsLoading] = useState(true)

    const isAdmin = user?.role === 'ADMIN'
    const USER_MONTHLY_QUOTA = 3000 // 3 keys × 1000 requests

    useEffect(() => {
        fetchUsageStats()
    }, [])

    const fetchUsageStats = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/dashboard/stats')
            setStats({
                totalApiCalls: response.data.totalApiCalls,
                activeApiKeys: response.data.activeApiKeys,
                successRate: response.data.successRate,
                remainingQuota: isAdmin ? -1 : (USER_MONTHLY_QUOTA - response.data.totalApiCalls)
            })
        } catch (error) {
            console.error("Failed to fetch usage stats:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const usagePercentage = isAdmin ? 0 : (stats.totalApiCalls / USER_MONTHLY_QUOTA) * 100

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Usage</h1>
                <p className="text-muted-foreground">
                    {isAdmin ? 'Track your unlimited API usage' : 'Monitor your API usage and quota'}
                </p>
            </div>

            {/* Plan Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>{isAdmin ? 'Owner Plan' : 'Free Plan'}</span>
                        {isAdmin && (
                            <span className="text-sm font-semibold px-3 py-1 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg">
                                ⚡ UNLIMITED
                            </span>
                        )}
                    </CardTitle>
                    <CardDescription>
                        {isAdmin
                            ? 'No limits on API requests or keys'
                            : 'Static quota with no subscription required'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isAdmin ? (
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">API Calls:</span>
                                <span className="font-medium">{stats.totalApiCalls.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Success Rate:</span>
                                <span className="font-medium text-green-600">{stats.successRate}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">API Keys:</span>
                                <span className="font-medium">{stats.activeApiKeys} active</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Monthly Quota:</span>
                                    <span className="font-medium">{USER_MONTHLY_QUOTA.toLocaleString()} requests</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Used:</span>
                                    <span className="font-medium">{stats.totalApiCalls.toLocaleString()} requests</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Remaining:</span>
                                    <span className={`font-medium ${stats.remainingQuota < 500 ? 'text-red-600' : 'text-green-600'}`}>
                                        {stats.remainingQuota.toLocaleString()} requests
                                    </span>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Usage Progress</span>
                                    <span>{usagePercentage.toFixed(1)}%</span>
                                </div>
                                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all ${usagePercentage > 90 ? 'bg-red-500' :
                                                usagePercentage > 75 ? 'bg-yellow-500' :
                                                    'bg-green-500'
                                            }`}
                                        style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Warning */}
                            {usagePercentage > 80 && (
                                <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
                                    <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                    <div className="text-sm">
                                        <p className="font-medium text-yellow-800 dark:text-yellow-600">
                                            {usagePercentage > 90 ? 'Quota Almost Exhausted' : 'Approaching Quota Limit'}
                                        </p>
                                        <p className="text-yellow-700 dark:text-yellow-500 mt-1">
                                            You have used {usagePercentage.toFixed(0)}% of your monthly quota.
                                            {usagePercentage > 95 && ' Consider reducing usage to avoid service interruption.'}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </CardContent>
            </Card>

            {/* Additional Stats */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : `${stats.successRate}%`}</div>
                        <p className="text-xs text-muted-foreground">Successful API requests</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active API Keys</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{isLoading ? '...' : stats.activeApiKeys}</div>
                        <p className="text-xs text-muted-foreground">
                            {isAdmin ? 'Unlimited keys available' : `Max ${3 - stats.activeApiKeys} more`}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
