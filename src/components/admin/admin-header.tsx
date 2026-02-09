"use client"

import { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { cn } from "@/lib/utils"

interface AdminHeaderProps {
    title: string
    subtitle?: string
    icon: LucideIcon
    iconColor?: "blue" | "green" | "purple" | "orange"
    onLogout: () => void
    className?: string
}

const iconBgClasses = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    purple: "bg-purple-600",
    orange: "bg-orange-600",
}

export function AdminHeader({
    title,
    subtitle,
    icon: Icon,
    iconColor = "blue",
    onLogout,
    className,
}: AdminHeaderProps) {
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            onLogout()
        }
    }

    return (
        <header className={cn("bg-card border-b border-border", className)}>
            <div className="px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-lg", iconBgClasses[iconColor])}>
                        <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-foreground">{title}</h1>
                        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button onClick={handleLogout} variant="outline" className="gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </Button>
                </div>
            </div>
        </header>
    )
}
