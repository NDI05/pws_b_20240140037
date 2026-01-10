"use client"

import { useState, useEffect } from "react"
import { Copy, Plus, Trash2, Check, Power, PowerOff } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import api from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

interface APIKey {
    id: string
    name: string
    key_prefix: string
    key?: string // Only present when just created
    usage_limit: number
    usage_count: number
    usage_percentage: number
    is_active: boolean
    created_at: string
    last_used: string | null
}

export default function ApiKeysPage() {
    const { user } = useAuth()
    const [keys, setKeys] = useState<APIKey[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isCreating, setIsCreating] = useState(false)
    const [newKeyName, setNewKeyName] = useState("")
    const [newKeyData, setNewKeyData] = useState<APIKey | null>(null)
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const isAdmin = user?.role === 'ADMIN'
    const MAX_USER_KEYS = 3

    useEffect(() => {
        fetchKeys()
    }, [])

    const fetchKeys = async () => {
        try {
            const response = await api.get("/api/users/api-keys")
            const keysData = response.data.map((k: any) => ({
                ...k,
                usage_percentage: k.usage_limit > 0 ? (k.usage_count / k.usage_limit) * 100 : 0
            }))
            setKeys(keysData)
        } catch (error) {
            console.error("Failed to fetch API keys:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleCreateKey = async (e: React.FormEvent) => {
        e.preventDefault()

        // Check user key limit
        if (!isAdmin && keys.length >= MAX_USER_KEYS) {
            alert(`You can only create up to ${MAX_USER_KEYS} API keys. Please delete an existing key first.`)
            return
        }

        setIsCreating(true)
        try {
            const response = await api.post("/api/users/api-keys", {
                name: newKeyName,
                usage_limit: 1000 // Default limit
            })
            setNewKeyData(response.data)
            setNewKeyName("")
            fetchKeys()
        } catch (error) {
            console.error("Failed to create API key:", error)
        } finally {
            setIsCreating(false)
        }
    }

    const handleDeleteKey = async (id: string) => {
        if (!confirm("Are you sure you want to delete this API key? This action cannot be undone.")) return;

        try {
            await api.delete(`/api/users/api-keys/${id}`)
            setKeys(keys.filter(k => k.id !== id))
        } catch (error) {
            console.error("Failed to delete API key:", error)
        }
    }

    const handleToggleKey = async (id: string) => {
        try {
            const keyToToggle = keys.find(k => k.id === id)
            await api.put(`/api/users/api-keys/${id}`, {
                is_active: !keyToToggle?.is_active
            })
            setKeys(keys.map(k => k.id === id ? { ...k, is_active: !k.is_active } : k))
        } catch (error) {
            console.error("Failed to toggle API key:", error)
        }
    }

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text)
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 2000)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
                    <p className="text-muted-foreground">
                        {isAdmin ? 'Unlimited API keys with no usage restrictions' : `Manage your API keys (${keys.length}/${MAX_USER_KEYS} used)`}
                    </p>
                </div>
                {isAdmin && (
                    <div className="px-3 py-1 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg">
                        <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            ⚡ UNLIMITED
                        </span>
                    </div>
                )}
            </div>

            {/* Create Key Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Create New API Key</CardTitle>
                    <CardDescription>Generate a new secure key for your applications</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreateKey} className="flex gap-4 items-end">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="name">Key Name</Label>
                            <Input
                                id="name"
                                placeholder="e.g. Production Application"
                                value={newKeyName}
                                onChange={(e) => setNewKeyName(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" disabled={isCreating}>
                            <Plus className="mr-2 h-4 w-4" />
                            Generate Key
                        </Button>
                    </form>

                    {/* New Key Display */}
                    {newKeyData && newKeyData.key && (
                        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                            <div className="flex flex-col space-y-2">
                                <span className="font-semibold text-green-800 dark:text-green-300 flex items-center gap-2">
                                    <Check className="h-4 w-4" /> Key Generated Successfully
                                </span>
                                <p className="text-sm text-green-700 dark:text-green-400">
                                    Please copy this key now. You won't be able to see it again!
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <code className="flex-1 p-2 bg-white dark:bg-black border rounded font-mono text-sm break-all">
                                        {newKeyData.key}
                                    </code>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        onClick={() => copyToClipboard(newKeyData.key!, "new-key")}
                                    >
                                        {copiedId === "new-key" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Keys List */}
            <div className="grid gap-4">
                {isLoading ? (
                    <p>Loading keys...</p>
                ) : keys.length === 0 ? (
                    <p className="text-muted-foreground">No API keys found. Create one to get started.</p>
                ) : (
                    keys.map((key) => (
                        <Card key={key.id} className={!key.is_active ? "opacity-60 bg-gray-50 dark:bg-gray-800/50" : ""}>
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold">{key.name}</h3>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${key.is_active ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-200 text-gray-600'}`}>
                                                {key.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <code className="text-sm font-mono text-muted-foreground bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                                                {key.key_prefix}••••••••••••••••
                                            </code>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => copyToClipboard(key.key_prefix, key.id)}
                                                className="h-8 w-8 p-0"
                                                title="Copy prefix (full key only available at creation)"
                                            >
                                                {copiedId === key.id ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                                            </Button>
                                        </div>
                                        <p className="text-xs text-muted-foreground italic">
                                            Full key only shown once at creation for security
                                        </p>
                                        <div className="text-xs text-muted-foreground flex gap-4">
                                            <span>Created: {formatDate(key.created_at)}</span>
                                            <span>Last Used: {key.last_used ? formatDate(key.last_used) : 'Never'}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-2 min-w-[200px]">
                                        <div className="text-sm font-medium">
                                            {key.usage_limit === -1 ? (
                                                <span className="text-purple-600 font-semibold">∞ Unlimited</span>
                                            ) : (
                                                `Usage: ${key.usage_count} / ${key.usage_limit}`
                                            )}
                                        </div>
                                        {key.usage_limit > 0 && (
                                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${key.usage_percentage > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                                                    style={{ width: `${Math.min(key.usage_percentage, 100)}%` }}
                                                />
                                            </div>
                                        )}

                                        <div className="flex gap-2 mt-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleToggleKey(key.id)}
                                            >
                                                {key.is_active ? (
                                                    <>
                                                        <PowerOff className="h-4 w-4 mr-1" />
                                                        Disable
                                                    </>
                                                ) : (
                                                    <>
                                                        <Power className="h-4 w-4 mr-1" />
                                                        Enable
                                                    </>
                                                )}
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => handleDeleteKey(key.id)}
                                            >
                                                <Trash2 className="h-4 w-4 mr-1" />
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
