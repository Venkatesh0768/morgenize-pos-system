"use client"

import { Clock, User, DollarSign, X, Check } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface OrderCardProps {
    order: {
        id: string
        customer: string
        items: string[]
        total: number
        createdAt: Date
        paymentStatus: "pending" | "paid"
        status: "new" | "accepted" | "preparing" | "payment" | "completed"
    }
    onDragStart: (e: React.DragEvent, orderId: string) => void
    onAccept?: () => void
    onReject?: () => void
    onMarkPaid?: () => void
}

export function OrderCard({ order, onDragStart, onAccept, onReject, onMarkPaid }: OrderCardProps) {
    const [elapsed, setElapsed] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date()
            const diff = Math.floor((now.getTime() - order.createdAt.getTime()) / 1000)
            setElapsed(diff)
        }, 1000)

        return () => clearInterval(interval)
    }, [order.createdAt])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    const getStatusColor = () => {
        switch (order.status) {
            case "new": return "border-l-red-500"
            case "accepted": return "border-l-orange-500"
            case "preparing": return "border-l-yellow-500"
            case "payment": return "border-l-blue-500"
            case "completed": return "border-l-green-500"
            default: return "border-l-border"
        }
    }

    const isUrgent = elapsed > 300 // 5 minutes

    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, order.id)}
            className={cn(
                "bg-card border border-border border-l-4 rounded-xl p-4 md:p-5 cursor-move hover:shadow-lg transition-all",
                getStatusColor(),
                isUrgent && "ring-2 ring-red-500"
            )}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3 md:mb-4">
                <div>
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-1">{order.id}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="text-xs md:text-sm">{order.customer}</span>
                    </div>
                </div>
                <div className={cn(
                    "flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-xs md:text-sm font-semibold",
                    isUrgent ? "bg-red-600 text-white" : "bg-muted text-muted-foreground"
                )}>
                    <Clock className="w-3 h-3 md:w-4 md:h-4" />
                    {formatTime(elapsed)}
                </div>
            </div>

            {/* Items */}
            <div className="mb-4 space-y-1.5">
                {order.items.map((item, idx) => (
                    <div key={idx} className="text-foreground text-sm bg-muted px-3 py-2 rounded-lg">
                        • {item}
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-teal-600" />
                    <span className="text-xl font-bold text-foreground">₹{order.total}</span>
                </div>
                <div className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold",
                    order.paymentStatus === "paid"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-muted text-muted-foreground"
                )}>
                    {order.paymentStatus === "paid" ? "PAID" : "UNPAID"}
                </div>
            </div>

            {/* Actions */}
            {order.status === "new" && (
                <div className="flex gap-2 mt-4">
                    <Button
                        onClick={onAccept}
                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white gap-2"
                    >
                        <Check className="w-4 h-4" />
                        Accept
                    </Button>
                    <Button
                        onClick={onReject}
                        variant="outline"
                        className="flex-1 gap-2 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                    >
                        <X className="w-4 h-4" />
                        Reject
                    </Button>
                </div>
            )}

            {order.status === "payment" && order.paymentStatus === "pending" && (
                <Button
                    onClick={onMarkPaid}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white mt-4"
                >
                    Mark as Paid
                </Button>
            )}
        </div>
    )
}
