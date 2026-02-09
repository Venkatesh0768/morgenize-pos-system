"use client"

import { useState, useEffect, useRef } from "react"
import { Users, ShoppingBag, Clock, DollarSign, CheckCircle, Trash2 } from "lucide-react"
import { OrderCard } from "@/components/kanban/order-card"
import { KanbanColumn } from "@/components/kanban/kanban-column"
import { StatCard } from "@/components/admin/stat-card-modern"

type OrderStatus = "new" | "accepted" | "preparing" | "payment" | "completed"

interface Order {
    id: string
    customer: string
    items: string[]
    total: number
    createdAt: Date
    paymentStatus: "pending" | "paid"
    status: OrderStatus
}

// Mock data
const initialOrders: Order[] = [
    {
        id: "#ORD-2024",
        customer: "Priya Sharma",
        items: ["2x Butter Chicken", "4x Naan", "1x Jeera Rice"],
        total: 1200,
        createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 mins ago
        paymentStatus: "pending",
        status: "new"
    },
    {
        id: "#ORD-2023",
        customer: "Rahul Kumar",
        items: ["1x Masala Dosa", "1x Filter Coffee"],
        total: 250,
        createdAt: new Date(Date.now() - 12 * 60 * 1000), // 12 mins ago
        paymentStatus: "pending",
        status: "preparing"
    },
    {
        id: "#ORD-2022",
        customer: "Amit Patel",
        items: ["3x Chai", "2x Vada Pav", "1x Samosa"],
        total: 180,
        createdAt: new Date(Date.now() - 25 * 60 * 1000), // 25 mins ago
        paymentStatus: "paid",
        status: "payment"
    },
]

export default function KanbanDashboard() {
    const [orders, setOrders] = useState<Order[]>(initialOrders)
    const [draggedOrderId, setDraggedOrderId] = useState<string | null>(null)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    // Play sound on new order
    useEffect(() => {
        audioRef.current = new Audio('/notification.mp3')
    }, [])

    const handleDragStart = (e: React.DragEvent, orderId: string) => {
        setDraggedOrderId(orderId)
        e.dataTransfer.effectAllowed = "move"
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = "move"
    }

    const handleDrop = (e: React.DragEvent, newStatus: OrderStatus) => {
        e.preventDefault()
        if (!draggedOrderId) return

        setOrders(prev => prev.map(order =>
            order.id === draggedOrderId
                ? { ...order, status: newStatus }
                : order
        ))
        setDraggedOrderId(null)
    }

    const handleReject = (orderId: string) => {
        setOrders(prev => prev.filter(order => order.id !== orderId))
    }

    const handleAccept = (orderId: string) => {
        setOrders(prev => prev.map(order =>
            order.id === orderId
                ? { ...order, status: "accepted" }
                : order
        ))
    }

    const handleMarkPaid = (orderId: string) => {
        setOrders(prev => prev.map(order =>
            order.id === orderId
                ? { ...order, paymentStatus: "paid", status: "completed" }
                : order
        ))
    }

    const getOrdersByStatus = (status: OrderStatus) => {
        return orders.filter(order => order.status === status)
            .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()) // Oldest first (most urgent)
    }

    const stats = {
        availableStaff: 12,
        newOrders: getOrdersByStatus("new").length,
        preparing: getOrdersByStatus("preparing").length,
        pendingPayments: orders.filter(o => o.paymentStatus === "pending").length,
        completedToday: getOrdersByStatus("completed").length + 48
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Top Summary Bar */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-4 md:px-8 py-4 md:py-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
                        <StatCard
                            title="Available Staff"
                            value={stats.availableStaff}
                            icon={Users}
                            iconColor="blue"
                        />
                        <StatCard
                            title="New Orders"
                            value={stats.newOrders}
                            icon={ShoppingBag}
                            iconColor="red"
                        />
                        <StatCard
                            title="Preparing"
                            value={stats.preparing}
                            icon={Clock}
                            iconColor="orange"
                        />
                        <StatCard
                            title="Pending Payments"
                            value={stats.pendingPayments}
                            icon={DollarSign}
                            iconColor="purple"
                        />
                        <StatCard
                            title="Completed Today"
                            value={stats.completedToday}
                            icon={CheckCircle}
                            iconColor="green"
                        />
                    </div>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="p-4 md:p-6">
                <div className="flex gap-3 md:gap-4 overflow-x-auto pb-4">
                    {/* New Requests */}
                    <KanbanColumn
                        title="New Requests"
                        count={getOrdersByStatus("new").length}
                        icon={ShoppingBag}
                        color="border-red-500"
                        onDrop={(e) => handleDrop(e, "new")}
                        onDragOver={handleDragOver}
                    >
                        {getOrdersByStatus("new").map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onDragStart={handleDragStart}
                                onAccept={() => handleAccept(order.id)}
                                onReject={() => handleReject(order.id)}
                            />
                        ))}
                    </KanbanColumn>

                    {/* Accepted */}
                    <KanbanColumn
                        title="Accepted"
                        count={getOrdersByStatus("accepted").length}
                        icon={CheckCircle}
                        color="border-orange-500"
                        onDrop={(e) => handleDrop(e, "accepted")}
                        onDragOver={handleDragOver}
                    >
                        {getOrdersByStatus("accepted").map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onDragStart={handleDragStart}
                            />
                        ))}
                    </KanbanColumn>

                    {/* Preparing */}
                    <KanbanColumn
                        title="Preparing"
                        count={getOrdersByStatus("preparing").length}
                        icon={Clock}
                        color="border-yellow-500"
                        onDrop={(e) => handleDrop(e, "preparing")}
                        onDragOver={handleDragOver}
                    >
                        {getOrdersByStatus("preparing").map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onDragStart={handleDragStart}
                            />
                        ))}
                    </KanbanColumn>

                    {/* Payment */}
                    <KanbanColumn
                        title="Payment"
                        count={getOrdersByStatus("payment").length}
                        icon={DollarSign}
                        color="border-blue-500"
                        onDrop={(e) => handleDrop(e, "payment")}
                        onDragOver={handleDragOver}
                    >
                        {getOrdersByStatus("payment").map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onDragStart={handleDragStart}
                                onMarkPaid={() => handleMarkPaid(order.id)}
                            />
                        ))}
                    </KanbanColumn>

                    {/* Completed */}
                    <KanbanColumn
                        title="Completed"
                        count={getOrdersByStatus("completed").length}
                        icon={CheckCircle}
                        color="border-green-500"
                        onDrop={(e) => handleDrop(e, "completed")}
                        onDragOver={handleDragOver}
                    >
                        {getOrdersByStatus("completed").map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                                onDragStart={handleDragStart}
                            />
                        ))}
                    </KanbanColumn>

                    {/* Reject Bin */}
                    <div className="flex flex-col h-full min-w-[180px] md:min-w-[200px]">
                        <div className="p-3 md:p-4 bg-card rounded-t-xl border-b-4 border-red-500">
                            <div className="flex items-center justify-center gap-2">
                                <Trash2 className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
                                <h2 className="text-sm md:text-base font-bold text-foreground">Reject</h2>
                            </div>
                        </div>
                        <div
                            onDrop={(e) => {
                                e.preventDefault()
                                if (draggedOrderId) {
                                    handleReject(draggedOrderId)
                                    setDraggedOrderId(null)
                                }
                            }}
                            onDragOver={handleDragOver}
                            className="flex-1 bg-card rounded-b-xl border border-border border-t-0 flex items-center justify-center min-h-[400px] md:min-h-[600px]"
                        >
                            <Trash2 className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground opacity-20" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
