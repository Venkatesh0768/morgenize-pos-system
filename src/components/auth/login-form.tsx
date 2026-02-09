"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "react-hot-toast"
import { Store, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [activeTab, setActiveTab] = useState<"staff" | "super">("staff")
    const router = useRouter()
    const supabase = createClient()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                toast.error(error.message)
                return
            }

            const role = data.session?.user?.user_metadata?.role

            toast.success("Logged in successfully")

            if (role === 'store-admin') {
                router.push('/store-admin')
            } else if (role === 'super-admin') {
                router.push('/super-admin')
            } else {
                router.push('/')
            }

            router.refresh()
        } catch (error) {
            console.error(error)
            toast.error("An unexpected error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Header Banner */}
            <Link href="/" className="block mb-8">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Order Food</h2>
                                <p className="text-sm text-white/90">Browse restaurants & order</p>
                            </div>
                        </div>
                        <ArrowRight className="w-6 h-6" />
                    </div>
                </div>
            </Link>

            {/* Login Card */}
            <div className="bg-card rounded-2xl shadow-xl p-8 border border-border">
                <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-6">STAFF / ADMIN LOGIN</p>

                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
                        <Store className="w-8 h-8 text-white" />
                    </div>

                    <h1 className="text-2xl font-bold text-foreground mb-2">POS System</h1>
                    <p className="text-sm text-muted-foreground">Multi-Tenant SaaS POS + CRM for Retail & Hospitality</p>
                </div>

                {/* Tab Buttons */}
                <div className="flex gap-2 mb-6 bg-muted p-1 rounded-xl">
                    <button
                        type="button"
                        onClick={() => setActiveTab("staff")}
                        className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === "staff"
                                ? "bg-card text-foreground shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <Store className="w-4 h-4" />
                            Staff Login
                        </div>
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab("super")}
                        className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === "super"
                                ? "bg-card text-foreground shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <Store className="w-4 h-4" />
                            Super Admin
                        </div>
                    </button>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <Label htmlFor="email" className="text-sm font-semibold text-foreground mb-2 block">
                            Email
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="staff@store.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="h-12 bg-muted border-border focus:bg-card"
                        />
                    </div>

                    <div>
                        <Label htmlFor="password" className="text-sm font-semibold text-foreground mb-2 block">
                            Password
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="h-12 bg-muted border-border focus:bg-card"
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 font-medium rounded-xl"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : activeTab === "staff" ? "Login" : "Login as Super Admin"}
                    </Button>
                </form>

                {/* Footer Note */}
                {/* <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium dark:text-blue-400 dark:hover:text-blue-300">
                            Sign up
                        </Link>
                    </p>
                </div> */}
            </div>
        </div>
    )
}
