"use client"

import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface DataTableProps {
    columns: {
        key: string
        label: string
        className?: string
    }[]
    data: Record<string, unknown>[]
    emptyMessage?: string
    onRowClick?: (row: Record<string, unknown>) => void
    renderCell?: (key: string, value: unknown, row: Record<string, unknown>) => ReactNode
    className?: string
}

export function DataTable({
    columns,
    data,
    emptyMessage = "No data available",
    onRowClick,
    renderCell,
    className,
}: DataTableProps) {
    return (
        <div className={cn("bg-card rounded-2xl shadow-sm overflow-hidden border border-border", className)}>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted border-b border-border">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className={cn(
                                        "px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-foreground",
                                        column.className
                                    )}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-6 py-12 text-center text-muted-foreground"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    onClick={() => onRowClick?.(row)}
                                    className={cn(
                                        "hover:bg-muted/50 transition-colors",
                                        onRowClick && "cursor-pointer"
                                    )}
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className={cn("px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm", column.className)}
                                        >
                                            {renderCell
                                                ? renderCell(column.key, row[column.key], row)
                                                : String(row[column.key] ?? "")}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
