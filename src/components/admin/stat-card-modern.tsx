"use client"

import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    iconColor?: "blue" | "green" | "purple" | "orange" | "teal" | "red"
    trend?: {
        value: string
        isPositive: boolean
    }
    subtitle?: string
}

const iconColorClasses = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
    orange: "bg-orange-500",
    teal: "bg-teal-500",
    red: "bg-red-500",
}

export function StatCard({
    title,
    value,
    icon: Icon,
    iconColor = "blue",
    trend,
    subtitle,
}: StatCardProps) {
    return (
        <div className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <div className={cn("p-3 rounded-xl", iconColorClasses[iconColor])}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                {trend && (
                    <div className={cn(
                        "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
                        trend.isPositive ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    )}>
                        <span>{trend.isPositive ? "↑" : "↓"}</span>
                        <span>{trend.value}</span>
                    </div>
                )}
            </div>
            <div>
                <p className="text-sm text-muted-foreground mb-1">{title}</p>
                <p className="text-3xl font-bold text-foreground">{value}</p>
                {subtitle && (
                    <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>
                )}
            </div>
        </div>
    )
}
