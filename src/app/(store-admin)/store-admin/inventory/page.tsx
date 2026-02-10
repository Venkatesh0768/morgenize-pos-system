"use client"

import { Button } from "@/components/ui/button"
import { Package, Plus, Search, AlertTriangle } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { DataTable } from "@/components/admin/data-table"

const mockInventory = [
    {
        id: "INV-001",
        name: "Chicken Breast",
        category: "Meat",
        quantity: "25 kg",
        minStock: "10 kg",
        status: "In Stock",
        lastUpdated: "2 hours ago"
    },
    {
        id: "INV-002",
        name: "Basmati Rice",
        category: "Grains",
        quantity: "8 kg",
        minStock: "15 kg",
        status: "Low Stock",
        lastUpdated: "5 hours ago"
    },
    {
        id: "INV-003",
        name: "Tomatoes",
        category: "Vegetables",
        quantity: "45 kg",
        minStock: "20 kg",
        status: "In Stock",
        lastUpdated: "1 hour ago"
    },
]

const tableColumns = [
    { key: "id", label: "Item ID" },
    { key: "name", label: "Name", className: "font-medium text-foreground" },
    { key: "category", label: "Category" },
    { key: "quantity", label: "Quantity" },
    { key: "minStock", label: "Min Stock" },
    { key: "status", label: "Status" },
    { key: "lastUpdated", label: "Last Updated" },
    { key: "action", label: "Actions" },
]

export default function InventoryPage() {
    const renderCell = (key: string, value: unknown) => {
        if (key === "status") {
            const isLow = value === "Low Stock"
            return (
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${isLow
                    ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                    : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    }`}>
                    {isLow && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {String(value)}
                </span>
            )
        }
        if (key === "action") {
            return (
                <div className="flex gap-2">
                    <Button size="sm" variant="outline">Update</Button>
                    <Button size="sm" variant="outline">Reorder</Button>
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
                            <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Track and manage your stock levels and supplies.
                            </p>
                        </div>
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                            <Plus className="w-4 h-4" />
                            Add Inventory Item
                        </Button>
                    </div>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Items"
                        value="248"
                        icon={Package}
                        iconColor="blue"
                    />
                    <StatCard
                        title="Low Stock Alerts"
                        value="12"
                        icon={AlertTriangle}
                        iconColor="orange"
                        subtitle="Needs reorder"
                    />
                    <StatCard
                        title="Out of Stock"
                        value="3"
                        icon={Package}
                        iconColor="red"
                        subtitle="Urgent"
                    />
                    <StatCard
                        title="Categories"
                        value="18"
                        icon={Package}
                        iconColor="purple"
                    />
                </div>

                {/* Inventory Table */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">Inventory Items</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {mockInventory.length} items tracked
                                </p>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search inventory..."
                                    className="pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                                />
                            </div>
                        </div>
                    </div>

                    <DataTable
                        columns={tableColumns}
                        data={mockInventory}
                        renderCell={renderCell}
                    />
                </div>
            </main>
        </div>
    )
}
