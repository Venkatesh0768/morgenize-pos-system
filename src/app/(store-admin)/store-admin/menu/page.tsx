"use client"

import { Button } from "@/components/ui/button"
import { UtensilsCrossed, Plus, Search } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { DataTable } from "@/components/admin/data-table"
import { useState } from "react"

const mockMenuItems = [
    {
        id: "ITEM-001",
        name: "Butter Chicken",
        category: "Main Course",
        price: "₹450",
        gst: "5%",
        stock: "Available",
        status: "Active"
    },
    {
        id: "ITEM-002",
        name: "Paneer Tikka",
        category: "Appetizer",
        price: "₹280",
        gst: "5%",
        stock: "Available",
        status: "Active"
    },
    {
        id: "ITEM-003",
        name: "Masala Dosa",
        category: "South Indian",
        price: "₹120",
        gst: "5%",
        stock: "Low Stock",
        status: "Active"
    },
]

const tableColumns = [
    { key: "id", label: "Item ID" },
    { key: "name", label: "Name", className: "font-medium text-foreground" },
    { key: "category", label: "Category" },
    { key: "price", label: "Price" },
    { key: "gst", label: "GST" },
    { key: "stock", label: "Stock" },
    { key: "status", label: "Status" },
    { key: "action", label: "Actions" },
]

export default function MenuPage() {
    const [categoryFilter, setCategoryFilter] = useState<string>("all")

    const renderCell = (key: string, value: any) => {
        if (key === "stock") {
            const isLow = value === "Low Stock"
            return (
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${isLow
                    ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                    : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    }`}>
                    {value}
                </span>
            )
        }
        if (key === "status") {
            return (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {value}
                </span>
            )
        }
        if (key === "action") {
            return (
                <div className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm" variant="outline" className="text-destructive">Delete</Button>
                </div>
            )
        }
        return <span className="text-muted-foreground">{value}</span>
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Menu Management</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Manage your menu items, pricing, and availability.
                            </p>
                        </div>
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                            <Plus className="w-4 h-4" />
                            Add Menu Item
                        </Button>
                    </div>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Items"
                        value="124"
                        icon={UtensilsCrossed}
                        iconColor="blue"
                        subtitle="+4 new items"
                    />
                    <StatCard
                        title="Categories"
                        value="12"
                        icon={UtensilsCrossed}
                        iconColor="purple"
                    />
                    <StatCard
                        title="Active Items"
                        value="118"
                        icon={UtensilsCrossed}
                        iconColor="green"
                    />
                    <StatCard
                        title="Low Stock"
                        value="6"
                        icon={UtensilsCrossed}
                        iconColor="orange"
                        subtitle="Needs attention"
                    />
                </div>

                {/* Menu Items Table */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">Menu Items</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {mockMenuItems.length} items in menu
                                </p>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search menu items..."
                                    className="pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                                />
                            </div>
                        </div>
                    </div>

                    <DataTable
                        columns={tableColumns}
                        data={mockMenuItems}
                        renderCell={renderCell}
                    />
                </div>
            </main>
        </div>
    )
}
