"use client"

import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionProps {
    children: ReactNode
    className?: string
    spacing?: "sm" | "md" | "lg"
}

const spacingClasses = {
    sm: "py-8",
    md: "py-12",
    lg: "py-16",
}

export function Section({ children, className, spacing = "md" }: SectionProps) {
    return (
        <section className={cn(spacingClasses[spacing], className)}>
            {children}
        </section>
    )
}
