"use client"

import { Button } from "@/components/ui/button"
import { ShoppingBag, RefreshCw, Filter, Search } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { DataTable } from "@/components/admin/data-table"
import { useState } from "react"

const mockOrders = [
    {
        id: "#ORD-2024",
        customer: "Priya S.",
        table: "Table 4",
        items: "2x Butter Chicken, 4x Naan, 1x Jeera Rice",
        amount: "₹1,200",
        status: "New Order",
        time: "Just now"
    },
    {
        id: "#ORD-2022",
        customer: "Rahul K.",
        table: "Delivery",
        items: "1x Masala Dosa, 1x Filter Coffee",
        amount: "₹250",
        status: "Preparing",
        time: "12m ago"
    },
    {
        id: "#ORD-2020",
        customer: "Amit B.",
        table: "Pickup",
        items: "3x Chai, 2x Vada Pav",
        amount: "₹180",
        status: "Ready",
        time: "25m ago"
    },
]

const tableColumns = [
    { key: "id", label: "Order ID" },
    { key: "customer", label: "Customer" },
    { key: "table", label: "Table/Type" },
    { key: "items", label: "Items Summary" },
    { key: "amount", label: "Amount" },
    { key: "status", label: "Status" },
    { key: "action", label: "Action" },
]

export default function OrdersPage() {
    const [statusFilter, setStatusFilter] = useState<"all" | "active" | "completed">("all")

    const renderCell = (key: string, value: unknown) => {
        if (key === "status") {
            const statusColors: Record<string, string> = {
                "New Order": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                "Preparing": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
                "Ready": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                "Completed": "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
            }
            return (
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[String(value)] || statusColors["Completed"]}`}>
                    {String(value)}
                </span>
            )
        }
        if (key === "action") {
            return (
                <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">
                    View
                </Button>
            )
        }
        return <span className="text-muted-foreground">{String(value)}</span>
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-4 md:px-8 py-4 md:py-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-xl md:text-2xl font-bold text-foreground">Live Orders</h1>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1">
                                Real-time management for active kitchen tickets.
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="gap-2" size="sm">
                                <Filter className="w-4 h-4" />
                                <span className="hidden sm:inline">Filter</span>
                            </Button>
                            <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2" size="sm">
                                <RefreshCw className="w-4 h-4" />
                                <span className="hidden sm:inline">Refresh</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <main className="p-4 md:p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
                    <StatCard
                        title="Active Orders"
                        value="12"
                        icon={ShoppingBag}
                        iconColor="blue"
                        subtitle="Kitchen Active"
                    />
                    <StatCard
                        title="Pending"
                        value="5"
                        icon={ShoppingBag}
                        iconColor="orange"
                        subtitle="Awaiting confirmation"
                    />
                    <StatCard
                        title="Completed Today"
                        value="48"
                        icon={ShoppingBag}
                        iconColor="green"
                        trend={{ value: "+15%", isPositive: true }}
                    />
                    <StatCard
                        title="Total Revenue"
                        value="₹12,450"
                        icon={ShoppingBag}
                        iconColor="teal"
                        trend={{ value: "+18%", isPositive: true }}
                    />
                </div>

                {/* Status Filter */}
                <div className="inline-flex gap-2 mb-6 bg-muted p-1 rounded-xl">
                    <button
                        onClick={() => setStatusFilter("all")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${statusFilter === "all"
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setStatusFilter("active")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${statusFilter === "active"
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        Active
                    </button>
                    <button
                        onClick={() => setStatusFilter("completed")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${statusFilter === "completed"
                            ? "bg-card text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        Completed
                    </button>
                </div>

                {/* Orders Table */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-4 md:p-6 border-b border-border">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-lg md:text-xl font-bold text-foreground">Order List</h2>
                                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                                    Showing {mockOrders.length} active orders
                                </p>
                            </div>
                            <div className="relative w-full sm:w-auto">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    className="w-full sm:w-auto pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                                />
                            </div>
                        </div>
                    </div>

                    <DataTable
                        columns={tableColumns}
                        data={mockOrders}
                        renderCell={renderCell}
                    />
                </div>
            </main>
        </div>
    )
}
