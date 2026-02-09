"use client"

import { ShoppingCart, User, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export function CustomerNavbar() {
    return (
        <header className="sticky top-0 z-50 bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-orange-500 p-2 rounded-lg">
                            <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg text-foreground">FoodCourt</h1>
                            <p className="text-xs text-muted-foreground">Mall / Food Court</p>
                        </div>
                    </Link>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Link href="/cart">
                            <Button variant="ghost" size="icon" className="relative">
                                <ShoppingCart className="w-5 h-5" />
                                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    0
                                </span>
                            </Button>
                        </Link>

                        <Link href="/login">
                            <Button variant="ghost" size="icon">
                                <User className="w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="pb-4">
                    <div className="relative">
                        <Input
                            type="search"
                            placeholder="Search for restaurants, cuisines, or dishes..."
                            className="w-full h-12 pl-4 pr-4 bg-muted border-border"
                        />
                    </div>
                </div>
            </div>
        </header>
    )
}
