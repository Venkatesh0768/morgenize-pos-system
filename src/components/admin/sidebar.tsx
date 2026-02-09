"use client"

import { LucideIcon, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useState } from "react"

interface NavItem {
    label: string
    href: string
    icon: LucideIcon
    badge?: number
}

interface SidebarProps {
    brandName: string
    brandSubtitle: string
    brandIcon: LucideIcon
    brandColor?: string
    mainMenuItems: NavItem[]
    systemMenuItems?: NavItem[]
    onLogout: () => void
    userInfo?: {
        name: string
        role: string
        avatar?: string
    }
}

export function Sidebar({
    brandName,
    brandSubtitle,
    brandIcon: BrandIcon,
    brandColor = "bg-teal-600",
    mainMenuItems,
    systemMenuItems = [],
    onLogout,
    userInfo,
}: SidebarProps) {
    const pathname = usePathname()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            onLogout()
        }
    }

    const SidebarContent = () => (
        <>
            {/* Brand Header */}
            <div className="p-6 border-b border-border">
                <div className="flex items-center gap-3">
                    <div className={cn("p-2.5 rounded-xl", brandColor)}>
                        <BrandIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-foreground text-lg">{brandName}</h1>
                        <p className="text-xs text-muted-foreground">{brandSubtitle}</p>
                    </div>
                </div>
            </div>

            {/* User Info (if provided) */}
            {userInfo && (
                <div className="px-4 py-4 border-b border-border">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                            {userInfo.avatar || userInfo.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">{userInfo.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{userInfo.role}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                {/* Main Menu */}
                <div className="px-4 mb-6">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
                        Main Menu
                    </p>
                    <div className="space-y-1">
                        {mainMenuItems.map((item) => {
                            const isActive = pathname === item.href
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                                        isActive
                                            ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="flex-1">{item.label}</span>
                                    {item.badge !== undefined && (
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-semibold",
                                            isActive ? "bg-white/20 text-white" : "bg-teal-600 text-white"
                                        )}>
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* System Menu */}
                {systemMenuItems.length > 0 && (
                    <div className="px-4">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
                            System
                        </p>
                        <div className="space-y-1">
                            {systemMenuItems.map((item) => {
                                const isActive = pathname === item.href
                                const Icon = item.icon
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                                            isActive
                                                ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20"
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                )}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 border-t border-border space-y-2">
                <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-sm font-medium text-muted-foreground">Theme</span>
                    <ThemeToggle />
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>
        </>
    )

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-card border border-border rounded-lg shadow-lg"
            >
                {isMobileMenuOpen ? (
                    <X className="w-6 h-6 text-foreground" />
                ) : (
                    <Menu className="w-6 h-6 text-foreground" />
                )}
            </button>

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar - Desktop (always visible) & Mobile (slide-in) */}
            <aside className={cn(
                "w-64 bg-card border-r border-border flex flex-col h-screen sticky top-0 z-40",
                "lg:translate-x-0 transition-transform duration-300",
                isMobileMenuOpen ? "fixed translate-x-0" : "fixed -translate-x-full lg:relative"
            )}>
                <SidebarContent />
            </aside>
        </>
    )
}
