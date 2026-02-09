"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Settings as SettingsIcon, Save, Bell, Lock, Store } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <h1 className="text-2xl font-bold text-foreground">Settings</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage your store settings and preferences.
                    </p>
                </div>
            </div>

            <main className="p-8 max-w-4xl">
                <div className="space-y-6">
                    {/* Store Information */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-600 rounded-lg">
                                <Store className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground">Store Information</h2>
                                <p className="text-sm text-muted-foreground">Update your store details</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="storeName">Store Name</Label>
                                    <Input id="storeName" defaultValue="Connaught Place" className="mt-2" />
                                </div>
                                <div>
                                    <Label htmlFor="branch">Branch</Label>
                                    <Input id="branch" defaultValue="Bandra West Branch" className="mt-2" />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="address">Address</Label>
                                <Input id="address" defaultValue="123 Main Street, Mumbai" className="mt-2" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" defaultValue="+91 98765 43210" className="mt-2" />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" defaultValue="store@example.com" className="mt-2" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-purple-600 rounded-lg">
                                <Bell className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground">Notifications</h2>
                                <p className="text-sm text-muted-foreground">Manage notification preferences</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">New Orders</p>
                                    <p className="text-sm text-muted-foreground">Get notified when new orders arrive</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">Low Stock Alerts</p>
                                    <p className="text-sm text-muted-foreground">Alert when inventory is running low</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">Staff Updates</p>
                                    <p className="text-sm text-muted-foreground">Notifications about staff activities</p>
                                </div>
                                <input type="checkbox" className="w-5 h-5" />
                            </div>
                        </div>
                    </div>

                    {/* Security */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-red-600 rounded-lg">
                                <Lock className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground">Security</h2>
                                <p className="text-sm text-muted-foreground">Manage your account security</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="currentPassword">Current Password</Label>
                                <Input id="currentPassword" type="password" className="mt-2" />
                            </div>
                            <div>
                                <Label htmlFor="newPassword">New Password</Label>
                                <Input id="newPassword" type="password" className="mt-2" />
                            </div>
                            <div>
                                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                <Input id="confirmPassword" type="password" className="mt-2" />
                            </div>
                            <Button variant="outline">Change Password</Button>
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
                            <Save className="w-4 h-4" />
                            Save Changes
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}
