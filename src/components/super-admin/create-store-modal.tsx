"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import { toast } from "react-hot-toast"

interface CreateStoreModalProps {
    isOpen: boolean
    onClose: () => void
}

export function CreateStoreModal({ isOpen, onClose }: CreateStoreModalProps) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        storeName: "",
        gstin: "",
        address: "",
        stateCode: "",
        adminEmail: "",
        adminPassword: "",
    })

    if (!isOpen) return null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await fetch("/api/admin/create-store", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Failed to create store")
            }

            toast.success("Store and admin account created successfully!")
            onClose()
            // Refresh the page to show new store
            window.location.reload()
        } catch (error: unknown) {
            console.error(error)
            toast.error(error instanceof Error ? error.message : "An error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Create New Store & Admin Account</h2>
                        <p className="text-sm text-gray-600 mt-1">Enter the details to create a new store and admin account.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="storeName" className="text-sm font-semibold text-gray-900 mb-2 block">
                                Store Name *
                            </Label>
                            <Input
                                id="storeName"
                                placeholder="My Restaurant"
                                value={formData.storeName}
                                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                                required
                                className="h-11 bg-gray-50 border-gray-200"
                            />
                        </div>

                        <div>
                            <Label htmlFor="gstin" className="text-sm font-semibold text-gray-900 mb-2 block">
                                GSTIN *
                            </Label>
                            <Input
                                id="gstin"
                                placeholder="22AAAAA0000A1Z5"
                                value={formData.gstin}
                                onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                                required
                                className="h-11 bg-gray-50 border-gray-200"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="address" className="text-sm font-semibold text-gray-900 mb-2 block">
                            Store Address *
                        </Label>
                        <Input
                            id="address"
                            placeholder="123 Main St, City"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            required
                            className="h-11 bg-gray-50 border-gray-200"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="stateCode" className="text-sm font-semibold text-gray-900 mb-2 block">
                                State Code *
                            </Label>
                            <Input
                                id="stateCode"
                                placeholder="MH"
                                value={formData.stateCode}
                                onChange={(e) => setFormData({ ...formData, stateCode: e.target.value })}
                                required
                                className="h-11 bg-gray-50 border-gray-200"
                            />
                        </div>

                        <div>
                            <Label htmlFor="adminEmail" className="text-sm font-semibold text-gray-900 mb-2 block">
                                Admin Email *
                            </Label>
                            <Input
                                id="adminEmail"
                                type="email"
                                placeholder="admin@store.com"
                                value={formData.adminEmail}
                                onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                                required
                                className="h-11 bg-gray-50 border-gray-200"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="adminPassword" className="text-sm font-semibold text-gray-900 mb-2 block">
                            Admin Password *
                        </Label>
                        <Input
                            id="adminPassword"
                            type="password"
                            placeholder="Min. 8 characters"
                            value={formData.adminPassword}
                            onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                            required
                            minLength={8}
                            className="h-11 bg-gray-50 border-gray-200"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-gray-900 hover:bg-gray-800"
                        >
                            {loading ? "Creating..." : "Create Store"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
