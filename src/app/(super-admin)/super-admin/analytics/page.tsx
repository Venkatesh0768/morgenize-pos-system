"use client"

import { BarChart3, TrendingUp, Store, Users } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"

export default function SuperAdminAnalyticsPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <h1 className="text-2xl font-bold text-foreground">Analytics & Reports</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Track performance across all your stores.
                    </p>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Revenue"
                        value="₹2.4M"
                        icon={TrendingUp}
                        iconColor="teal"
                        trend={{ value: "+24%", isPositive: true }}
                    />
                    <StatCard
                        title="Total Orders"
                        value="1,248"
                        icon={BarChart3}
                        iconColor="blue"
                        trend={{ value: "+18%", isPositive: true }}
                    />
                    <StatCard
                        title="Active Stores"
                        value="3"
                        icon={Store}
                        iconColor="green"
                    />
                    <StatCard
                        title="Total Customers"
                        value="4,520"
                        icon={Users}
                        iconColor="purple"
                        trend={{ value: "+12%", isPositive: true }}
                    />
                </div>

                {/* Placeholder for Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-card rounded-2xl p-8 border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-4">Revenue by Store</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Revenue comparison chart will be displayed here</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-8 border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-4">Store Performance</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <Store className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Performance metrics chart will be displayed here</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-8 border border-border lg:col-span-2">
                        <h3 className="text-lg font-bold text-foreground mb-4">Revenue Trends</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Monthly revenue trend chart will be displayed here</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
