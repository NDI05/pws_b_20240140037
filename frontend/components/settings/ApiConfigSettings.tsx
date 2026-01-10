"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthContext"
import { Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ApiConfigSettings() {
    const { user } = useAuth()
    const [copied, setCopied] = useState(false)
    const apiBaseUrl = process.env.NEXT_PUBLIC_SENTIMENT_API_URL || 'http://localhost:8000/api/v1'

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>API Configuration</CardTitle>
                <CardDescription>
                    View your API connection settings
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="apiBaseUrl">API Base URL</Label>
                        <div className="flex gap-2">
                            <Input
                                id="apiBaseUrl"
                                value={apiBaseUrl}
                                className="flex-1 bg-gray-50 dark:bg-gray-900"
                                readOnly
                                disabled
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => copyToClipboard(apiBaseUrl)}
                            >
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            The sentiment analysis API endpoint (read-only)
                        </p>
                    </div>

                    {user?.role !== 'ADMIN' && (
                        <div className="space-y-2">
                            <Label>Account Type</Label>
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
                                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Free Plan</p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                                    • Maximum 3 API keys<br />
                                    • 1000 requests per key<br />
                                    • Standard support
                                </p>
                            </div>
                        </div>
                    )}

                    {user?.role === 'ADMIN' && (
                        <div className="space-y-2">
                            <Label>Account Type</Label>
                            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-md">
                                <p className="text-sm font-medium text-purple-900 dark:text-purple-100 flex items-center gap-2">
                                    ⚡ Owner Plan
                                </p>
                                <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
                                    • Unlimited API keys<br />
                                    • Unlimited requests<br />
                                    • Full system access<br />
                                    • Priority support
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t">
                        <h3 className="text-sm font-medium mb-2">Need Help?</h3>
                        <p className="text-sm text-muted-foreground">
                            View our <a href="#" className="text-primary hover:underline">API Documentation</a> for integration guides and examples.
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
