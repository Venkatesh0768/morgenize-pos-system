"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Store, Plus, Search } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { CreateStoreModal } from "@/components/super-admin/create-store-modal"
import { DataTable } from "@/components/admin/data-table"

// Mock data - will be replaced with real Supabase data
const mockStores = [
    {
        id: "STR-1778459124428-1825",
        name: "Lasan Restaurant",
        gstin: "22AAAAA0000A1Z5",
        address: "123 Main Street, Ahmedabad",
        adminEmail: "admin@lasan.com",
        status: "active",
        createdAt: "2/7/2026",
    },
    {
        id: "STR-1778619786227-4231",
        name: "Shiva Nasta House",
        gstin: "rfe34r9hfbr3erf",
        address: "Address",
        adminEmail: "admin@shiva.com",
        status: "active",
        createdAt: "2/9/2026",
    },
    {
        id: "STR-1778620995084-3044",
        name: "Venkatesh",
        gstin: "234567890832b31",
        address: "Gate No 3 , House No A48 , Keshar Bhavani Society",
        adminEmail: "admin@venkatesh.com",
        status: "active",
        createdAt: "2/9/2026",
    },
]

const tableColumns = [
    { key: "id", label: "Store ID" },
    { key: "name", label: "Name", className: "font-medium text-foreground" },
    { key: "gstin", label: "GSTIN" },
    { key: "address", label: "Address" },
    { key: "adminEmail", label: "Admin Email" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created" },
    { key: "action", label: "Actions" },
]

export default function SuperAdminStoresPage() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const renderCell = (key: string, value: unknown) => {
        if (key === "status") {
            return (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {String(value)}
                </span>
            )
        }
        if (key === "action") {
            return (
                <div className="flex gap-2">
                    <Button size="sm" variant="outline">View</Button>
                    <Button size="sm" variant="outline">Edit</Button>
                </div>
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
                            <h1 className="text-2xl font-bold text-foreground">Store Management</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Manage all your stores and store admins.
                            </p>
                        </div>
                        <Button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            Create Store & Admin
                        </Button>
                    </div>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Stores"
                        value={mockStores.length}
                        icon={Store}
                        iconColor="blue"
                        subtitle="+2 this month"
                    />
                    <StatCard
                        title="Active Stores"
                        value={mockStores.length}
                        icon={Store}
                        iconColor="green"
                    />
                    <StatCard
                        title="Total Revenue"
                        value="₹2.4M"
                        icon={Store}
                        iconColor="teal"
                        trend={{ value: "+24%", isPositive: true }}
                    />
                    <StatCard
                        title="Avg per Store"
                        value="₹800K"
                        icon={Store}
                        iconColor="purple"
                    />
                </div>

                {/* Stores Table */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">All Stores</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {mockStores.length} stores registered
                                </p>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search stores..."
                                    className="pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                                />
                            </div>
                        </div>
                    </div>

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
