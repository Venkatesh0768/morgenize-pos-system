"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Settings as SettingsIcon, Save, Bell, Lock, Shield } from "lucide-react"

export default function SuperAdminSettingsPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Page Header */}
            <div className="bg-card border-b border-border sticky top-0 z-10">
                <div className="px-8 py-6">
                    <h1 className="text-2xl font-bold text-foreground">Settings</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage system-wide settings and preferences.
                    </p>
                </div>
            </div>

            <main className="p-8 max-w-4xl">
                <div className="space-y-6">
                    {/* System Configuration */}
                    <div className="bg-card rounded-2xl p-6 border border-border">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-600 rounded-lg">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-foreground">System Configuration</h2>
                                <p className="text-sm text-muted-foreground">Global system settings</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="companyName">Company Name</Label>
                                    <Input id="companyName" defaultValue="Spice Route POS" className="mt-2" />
                                </div>
                                <div>
                                    <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                                    <Input id="taxRate" type="number" defaultValue="18" className="mt-2" />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="supportEmail">Support Email</Label>
                                <Input id="supportEmail" type="email" defaultValue="support@spiceroute.com" className="mt-2" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="currency">Currency</Label>
                                    <Input id="currency" defaultValue="INR" className="mt-2" />
                                </div>
                                <div>
                                    <Label htmlFor="timezone">Timezone</Label>
                                    <Input id="timezone" defaultValue="Asia/Kolkata" className="mt-2" />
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
                                <p className="text-sm text-muted-foreground">System-wide notification preferences</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">New Store Registration</p>
                                    <p className="text-sm text-muted-foreground">Get notified when new stores are created</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">Critical Alerts</p>
                                    <p className="text-sm text-muted-foreground">System-wide critical alerts and errors</p>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-foreground">Daily Reports</p>
                                    <p className="text-sm text-muted-foreground">Receive daily performance summaries</p>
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
