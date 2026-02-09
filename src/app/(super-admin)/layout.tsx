"use client"

import { Sidebar } from "@/components/admin/sidebar"
import { useAuth } from "@/context/auth-context"
import { LayoutDashboard, Store, BarChart3, Settings, Shield } from "lucide-react"

export default function SuperAdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { signOut, user } = useAuth()

    const mainMenuItems = [
        { label: "Dashboard", href: "/super-admin", icon: LayoutDashboard },
        { label: "Stores", href: "/super-admin/stores", icon: Store },
        { label: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
    ]

    const systemMenuItems = [
        { label: "Settings", href: "/super-admin/settings", icon: Settings },
    ]

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <Sidebar
                brandName="Super Admin"
                brandSubtitle="System Administrator"
                brandIcon={Shield}
                brandColor="bg-blue-600"
                mainMenuItems={mainMenuItems}
                systemMenuItems={systemMenuItems}
                onLogout={signOut}
                userInfo={{
                    name: user?.email?.split('@')[0] || "Admin",
                    role: "Super Administrator",
                }}
            />
            <main className="flex-1 overflow-y-auto w-full lg:w-auto">
                {children}
            </main>
        </div>
    )
}
