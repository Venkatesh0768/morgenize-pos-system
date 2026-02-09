"use client"

import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface KanbanColumnProps {
    title: string
    count: number
    icon: LucideIcon
    color: string
    children: React.ReactNode
    onDrop: (e: React.DragEvent) => void
    onDragOver: (e: React.DragEvent) => void
}

export function KanbanColumn({ title, count, icon: Icon, color, children, onDrop, onDragOver }: KanbanColumnProps) {
    return (
        <div className="flex flex-col h-full min-w-[280px] sm:min-w-[300px] md:min-w-[320px]">
            {/* Column Header */}
            <div className={cn("p-3 md:p-4 rounded-t-xl border-b-4 bg-card", color)}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 md:gap-3">
                        <Icon className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
                        <h2 className="text-sm md:text-base font-bold text-foreground">{title}</h2>
                    </div>
                    <div className="bg-muted text-foreground px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                        {count}
                    </div>
                </div>
            </div>

            {/* Column Content */}
            <div
                onDrop={onDrop}
                onDragOver={onDragOver}
                className="flex-1 bg-card p-3 md:p-4 space-y-3 md:space-y-4 overflow-y-auto rounded-b-xl border border-border border-t-0 min-h-[400px] md:min-h-[600px]"
            >
                {children}
            </div>
        </div>
    )
}
