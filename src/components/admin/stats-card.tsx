"use client"

import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    iconColor?: "blue" | "green" | "purple" | "orange" | "red"
    trend?: string
    className?: string
}

const iconColorClasses = {
    blue: "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    green: "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400",
    purple: "bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    orange: "bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
    red: "bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400",
}

export function StatsCard({
    title,
    value,
    icon: Icon,
    iconColor = "blue",
    trend,
    className,
}: StatsCardProps) {
    return (
        <div className={cn("bg-card rounded-2xl p-6 shadow-sm border border-border", className)}>
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-sm text-muted-foreground mb-1">{title}</p>
                    <p className="text-3xl font-bold text-foreground">{value}</p>
                </div>
                <div className={cn("p-3 rounded-xl", iconColorClasses[iconColor])}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
            {trend && <p className="text-xs text-muted-foreground">{trend}</p>}
        </div>
    )
}
