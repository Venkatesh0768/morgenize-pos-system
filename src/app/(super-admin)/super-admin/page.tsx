"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Store, TrendingUp, Users, Plus, Bell } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { DataTable } from "@/components/admin/data-table"
import { CreateStoreModal } from "@/components/super-admin/create-store-modal"

// Mock data - will be replaced with real Supabase data
const mockStores = [
    {
        id: "STR-1778459124428-1825",
        name: "Lasan Restaurant",
        gstin: "22AAAAA0000A1Z5",
        address: "123 Main Street, Ahmedabad",
        status: "active",
        createdAt: "2/7/2026",
    },
    {
        id: "STR-1778619786227-4231",
        name: "Shiva Nasta House",
        gstin: "rfe34r9hfbr3erf",
        address: "Address",
        status: "active",
        createdAt: "2/9/2026",
    },
    {
        id: "STR-1778620995084-3044",
        name: "Venkatesh",
        gstin: "234567890832b31",
        address: "Gate No 3, House No A48, Keshar Bhavani Society",
        status: "active",
        createdAt: "2/9/2026",
    },
]

const tableColumns = [
    { key: "id", label: "Store ID" },
    { key: "name", label: "Name", className: "font-medium text-foreground" },
    { key: "gstin", label: "GSTIN" },
    { key: "address", label: "Address" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created" },
]

export default function SuperAdminDashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const renderCell = (key: string, value: unknown) => {
        if (key === "status") {
            return (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {String(value)}
                </span>
            )
        }
        return <span className="text-muted-foreground">{String(value)}</span>
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Performance Dashboard</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Welcome back, here&apos;s what&apos;s happening at your stores today.
                            </p>
                        </div>
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                            <Bell className="w-4 h-4" />
                            New Order
                        </Button>
                    </div>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Stores"
                        value={mockStores.length}
                        icon={Store}
                        iconColor="blue"
                        subtitle="+4 new items"
                    />
                    <StatCard
                        title="Active Staff"
                        value="12"
                        icon={Users}
                        iconColor="purple"
                        subtitle="3 on break"
                    />
                    <StatCard
                        title="Total Customers"
                        value="1,450"
                        icon={Users}
                        iconColor="teal"
                        trend={{ value: "12% vs last week", isPositive: true }}
                    />
                    <StatCard
                        title="Low Stock Alerts"
                        value="3"
                        icon={TrendingUp}
                        iconColor="orange"
                        subtitle="View items →"
                    />
                </div>

                {/* Store Management Section */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-6 border-b border-border flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-foreground">Store Management</h2>
                            <p className="text-sm text-muted-foreground mt-1">Manage all your stores and admins</p>
                        </div>
                        <Button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Create Store & Admin
                        </Button>
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={tableColumns}
                        data={mockStores}
                        renderCell={renderCell}
                    />
                </div>
            </main>

            {/* Create Store Modal */}
            <CreateStoreModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    )
}
