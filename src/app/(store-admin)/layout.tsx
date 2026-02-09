"use client"

import { Sidebar } from "@/components/admin/sidebar"
import { useAuth } from "@/context/auth-context"
import { LayoutDashboard, ShoppingBag, Package, Users, BarChart3, Settings, UtensilsCrossed } from "lucide-react"

export default function StoreAdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { signOut, user } = useAuth()

    const mainMenuItems = [
        { label: "Dashboard", href: "/store-admin", icon: LayoutDashboard },
        { label: "Orders", href: "/store-admin/orders", icon: ShoppingBag, badge: 12 },
        { label: "Menu", href: "/store-admin/menu", icon: UtensilsCrossed },
        { label: "Inventory", href: "/store-admin/inventory", icon: Package },
        { label: "Staff", href: "/store-admin/staff", icon: Users },
        { label: "Analytics", href: "/store-admin/analytics", icon: BarChart3 },
    ]

    const systemMenuItems = [
        { label: "Settings", href: "/store-admin/settings", icon: Settings },
    ]

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <Sidebar
                brandName="Store Admin"
                brandSubtitle="POS Store Admin"
                brandIcon={ShoppingBag}
                brandColor="bg-teal-600"
                mainMenuItems={mainMenuItems}
                systemMenuItems={systemMenuItems}
                onLogout={signOut}
                userInfo={{
                    name: user?.email?.split('@')[0] || "Store Manager",
                    role: "Store Manager",
                }}
            />
            <main className="flex-1 overflow-y-auto w-full lg:w-auto">
                {children}
            </main>
        </div>
    )
}
