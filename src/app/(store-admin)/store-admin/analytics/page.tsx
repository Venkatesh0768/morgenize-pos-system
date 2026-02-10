"use client"

import { BarChart3, TrendingUp, TrendingDown } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card-modern"

export default function AnalyticsPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <h1 className="text-2xl font-bold text-foreground">Analytics & Reports</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Track your store&apos;s performance and insights.
                    </p>
                </div>
            </div>

            <main className="p-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Today's Revenue"
                        value="₹12,450"
                        icon={TrendingUp}
                        iconColor="teal"
                        trend={{ value: "+18%", isPositive: true }}
                    />
                    <StatCard
                        title="Orders Today"
                        value="48"
                        icon={BarChart3}
                        iconColor="blue"
                        trend={{ value: "+12%", isPositive: true }}
                    />
                    <StatCard
                        title="Avg Order Value"
                        value="₹259"
                        icon={TrendingUp}
                        iconColor="green"
                        trend={{ value: "+5%", isPositive: true }}
                    />
                    <StatCard
                        title="Customer Footfall"
                        value="156"
                        icon={TrendingDown}
                        iconColor="orange"
                        trend={{ value: "-3%", isPositive: false }}
                    />
                </div>

                {/* Placeholder for Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-card rounded-2xl p-8 border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-4">Sales Overview</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Sales chart will be displayed here</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-8 border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-4">Top Selling Items</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Top items chart will be displayed here</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-8 border border-border lg:col-span-2">
                        <h3 className="text-lg font-bold text-foreground mb-4">Revenue Trends</h3>
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <div className="text-center">
                                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                <p>Revenue trend chart will be displayed here</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
