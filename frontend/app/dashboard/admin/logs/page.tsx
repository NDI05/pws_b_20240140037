"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, FileText } from "lucide-react"
import api from "@/lib/api"

interface UsageLog {
    id: string;
    user_id: string;
    endpoint: string;
    method: string;
    keyword: string | null;
    status_code: number;
    response_time: number;
    created_at: string;
    ip_address: string | null;
}

export default function AdminLogsPage() {
    const [logs, setLogs] = useState<UsageLog[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [page, setPage] = useState(1)
    const limit = 50

    useEffect(() => {
        fetchLogs()
    }, [page])

    const fetchLogs = async () => {
        try {
            setIsLoading(true)
            const response = await api.get(`/api/admin/logs?page=${page}&limit=${limit}`)
            setLogs(response.data.logs)
        } catch (error) {
            console.error("Failed to fetch logs:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const getStatusBadge = (statusCode: number) => {
        if (statusCode >= 200 && statusCode < 300) {
            return <Badge className="bg-green-500">Success</Badge>
        } else if (statusCode >= 400 && statusCode < 500) {
            return <Badge variant="destructive">Client Error</Badge>
        } else if (statusCode >= 500) {
            return <Badge className="bg-purple-500">Server Error</Badge>
        }
        return <Badge variant="secondary">{statusCode}</Badge>
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                    <FileText className="h-8 w-8" />
                    Platform Logs
                </h1>
                <p className="text-muted-foreground">View all API requests across the platform</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>API Request Logs</CardTitle>
                    <CardDescription>
                        Showing page {page} • {limit} entries per page
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p className="text-center text-muted-foreground py-8">Loading logs...</p>
                    ) : logs.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">No logs found</p>
                    ) : (
                        <>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Timestamp</TableHead>
                                            <TableHead>Endpoint</TableHead>
                                            <TableHead>Keyword</TableHead>
                                            <TableHead>Method</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Response Time</TableHead>
                                            <TableHead>IP Address</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {logs.map((log) => (
                                            <TableRow key={log.id}>
                                                <TableCell className="font-mono text-xs">
                                                    {new Date(log.created_at).toLocaleString()}
                                                </TableCell>
                                                <TableCell className="font-mono text-sm">
                                                    {log.endpoint}
                                                </TableCell>
                                                <TableCell>
                                                    {log.keyword || '-'}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{log.method}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(log.status_code)}
                                                </TableCell>
                                                <TableCell className="font-mono text-sm">
                                                    {log.response_time.toFixed(3)}s
                                                </TableCell>
                                                <TableCell className="font-mono text-xs text-muted-foreground">
                                                    {log.ip_address || 'N/A'}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between mt-4">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                >
                                    <ChevronLeft className="h-4 w-4 mr-1" />
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {page}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => p + 1)}
                                    disabled={logs.length < limit}
                                >
                                    Next
                                    <ChevronRight className="h-4 w-4 ml-1" />
                                </Button>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
