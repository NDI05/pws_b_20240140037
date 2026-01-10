"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"

export default function AdminRoute({ children }: { children: React.ReactNode }) {
    const { user, isLoading, isAdmin } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!isLoading) {
            if (!user) {
                router.push("/login")
            } else if (!isAdmin) {
                router.push("/dashboard")
            }
        }
    }, [user, isLoading, isAdmin, router])

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center">Loading...</div>
    }

    return isAdmin ? <>{children}</> : null
}
