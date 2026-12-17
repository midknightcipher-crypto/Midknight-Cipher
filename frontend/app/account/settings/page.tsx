'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { User, Mail, Bell, Shield } from 'lucide-react'
import { brand } from '@/config/brand'

export default function AccountSettingsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    setSaveSuccess(false)

    // Mock save - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsLoading(false)
    setSaveSuccess(true)

    // Clear success message after 3 seconds
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  return (
    <div className="section">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-heading mb-2">Account Settings</h1>
          <p className="text-body">Manage your account preferences and security</p>
        </div>

        <div className="max-w-2xl space-y-8">
          {/* Profile Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-medium">Profile Information</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Doe" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" defaultValue="+91 98765 43210" />
            </div>
          </div>

          <Separator />

          {/* Email Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-medium">Email</h2>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="john@example.com" disabled />
              <p className="text-xs text-muted-foreground">
                Contact support to change your email address
              </p>
            </div>
          </div>

          <Separator />

          {/* Notification Preferences */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-medium">Notification Preferences</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="orderUpdates">Order Updates</Label>
                  <p className="text-xs text-muted-foreground">
                    Receive notifications about your orders
                  </p>
                </div>
                <Switch id="orderUpdates" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="promotions">Promotions & Offers</Label>
                  <p className="text-xs text-muted-foreground">
                    Receive exclusive deals and new drops
                  </p>
                </div>
                <Switch id="promotions" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="newsletter">Newsletter</Label>
                  <p className="text-xs text-muted-foreground">
                    Weekly style updates and inspiration
                  </p>
                </div>
                <Switch id="newsletter" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Security */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-medium">Security</h2>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Enable Two-Factor Authentication
              </Button>
            </div>
          </div>

          <Separator />

          {/* Save Button */}
          <div className="flex items-center justify-between">
            {saveSuccess && (
              <p className="text-sm text-accent">Settings saved successfully</p>
            )}
            <div className="flex gap-3 ml-auto">
              <Button variant="outline">Cancel</Button>
              <Button onClick={handleSave} disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
