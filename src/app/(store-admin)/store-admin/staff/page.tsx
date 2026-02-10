"use client"

import { Button } from "@/components/ui/button"
import { Users, Plus, Search, UserCheck } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"
import { DataTable } from "@/components/admin/data-table"

const mockStaff = [
    {
        id: "STF-001",
        name: "Arjun Mehta",
        role: "Store Manager",
        email: "arjun@store.com",
        phone: "+91 98765 43210",
        status: "Active",
        shift: "Morning"
    },
    {
        id: "STF-002",
        name: "Priya Sharma",
        role: "Chef",
        email: "priya@store.com",
        phone: "+91 98765 43211",
        status: "On Break",
        shift: "Morning"
    },
    {
        id: "STF-003",
        name: "Rahul Kumar",
        role: "Waiter",
        email: "rahul@store.com",
        phone: "+91 98765 43212",
        status: "Active",
        shift: "Evening"
    },
]

const tableColumns = [
    { key: "id", label: "Staff ID" },
    { key: "name", label: "Name", className: "font-medium text-foreground" },
    { key: "role", label: "Role" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "shift", label: "Shift" },
    { key: "status", label: "Status" },
    { key: "action", label: "Actions" },
]

export default function StaffPage() {
    const renderCell = (key: string, value: unknown) => {
        if (key === "status") {
            const statusColors: Record<string, string> = {
                "Active": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                "On Break": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
                "Offline": "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
            }
            return (
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[String(value)] || statusColors["Offline"]}`}>
                    {String(value)}
                </span>
            )
        }
        if (key === "action") {
            return (
                <div className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm" variant="outline">Schedule</Button>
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
                            <h1 className="text-2xl font-bold text-foreground">Staff Management</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Manage your team members, schedules, and roles.
                            </p>
                        </div>
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                            <Plus className="w-4 h-4" />
                            Add Staff Member
                        </Button>
                    </div>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Staff"
                        value="24"
                        icon={Users}
                        iconColor="blue"
                    />
                    <StatCard
                        title="Active Now"
                        value="12"
                        icon={UserCheck}
                        iconColor="green"
                        subtitle="On duty"
                    />
                    <StatCard
                        title="On Break"
                        value="3"
                        icon={Users}
                        iconColor="orange"
                    />
                    <StatCard
                        title="Offline"
                        value="9"
                        icon={Users}
                        iconColor="purple"
                    />
                </div>

                {/* Staff Table */}
                <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">Staff Members</h2>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {mockStaff.length} team members
                                </p>
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search staff..."
                                    className="pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                                />
                            </div>
                        </div>
                    </div>

                    <DataTable
                        columns={tableColumns}
                        data={mockStaff}
                        renderCell={renderCell}
                    />
                </div>
            </main>
        </div>
    )
}
