"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, Key, LayoutDashboard, LogOut, Settings, CreditCard, Users, FileText, LineChart } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { cn } from "@/lib/utils"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const { user, logout } = useAuth()

    const navItems = [
        {
            title: "Overview",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            title: "API Keys",
            href: "/dashboard/api-keys",
            icon: Key,
        },
        {
            title: "Usage",
            href: "/dashboard/usage",
            icon: CreditCard,
        },
        {
            title: "Analytics",
            href: "/dashboard/analytics",
            icon: BarChart3,
        },
        {
            title: "Settings",
            href: "/dashboard/settings",
            icon: Settings,
        },
    ]

    const adminNavItems = [
        {
            title: "System Overview",
            href: "/dashboard/admin",
            icon: LayoutDashboard,
        },
        {
            title: "Platform Logs",
            href: "/dashboard/admin/logs",
            icon: FileText,
        },
        {
            title: "System Analytics",
            href: "/dashboard/admin/analytics",
            icon: LineChart,
        },
    ]

    return (
        <div className="flex min-h-screen flex-col lg:flex-row">
            {/* Sidebar */}
            <aside className="w-full lg:w-64 border-r bg-gray-50/40 dark:bg-gray-800/40 flex-shrink-0">
                <div className="flex h-14 items-center border-b px-6 font-bold text-xl">
                    SentimentAPI
                </div>
                <div className="p-4 space-y-4">
                    {/* User Info Mobile/Desktop */}
                    <div className="px-2 py-2 mb-4 bg-white dark:bg-gray-900 rounded-md border shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium truncate">{user?.full_name || 'User'}</p>
                            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                            <div className="mt-1 text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full inline-block">
                                {user?.role === 'ADMIN' ? 'Owner' : 'Free Plan'}
                            </div>
                        </div>
                        <ModeToggle />
                    </div>

                    <nav className="space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                                    pathname === item.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.title}
                            </Link>
                        ))}
                    </nav>

                    {/* Admin Navigation */}
                    {user?.role === 'ADMIN' && (
                        <div className="mt-6">
                            <h4 className="mb-2 px-4 text-xs font-semibold tracking-tight text-muted-foreground">
                                Admin Controls
                            </h4>
                            <nav className="space-y-1">
                                {adminNavItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                                            pathname === item.href
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                                        )}
                                    >
                                        <item.icon className="h-4 w-4" />
                                        {item.title}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    )}
                </div>
                <div className="p-4 mt-auto border-t">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={logout}>
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 lg:p-8 p-4 bg-background">
                {children}
            </main>
        </div>
    )
}
