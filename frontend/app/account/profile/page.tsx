import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { brand } from '@/config/brand'

export const metadata = {
  title: `Profile Settings - ${brand.name}`,
  description: 'Update your personal information.',
}

export default function ProfilePage() {
  return (
    <div className="section">
      <div className="container-custom max-w-2xl">
        <div className="mb-8">
          <h1 className="text-heading mb-2">Profile Settings</h1>
          <p className="text-body">Update your personal information</p>
        </div>

        <div className="bg-card border border-border rounded-sm p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">First Name</label>
              <Input defaultValue="John" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Last Name</label>
              <Input defaultValue="Doe" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" defaultValue="john@example.com" disabled />
            <p className="text-xs text-muted-foreground">Email cannot be changed</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Phone</label>
            <Input type="tel" defaultValue="+91 98765 43210" />
          </div>

          <div className="pt-4 border-t border-border">
            <Button>Save Changes</Button>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="bg-card border border-border rounded-sm p-6 mt-6 space-y-6">
          <h2 className="text-lg font-semibold">Change Password</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Password</label>
              <Input type="password" placeholder="•••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">New Password</label>
              <Input type="password" placeholder="•••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Confirm New Password</label>
              <Input type="password" placeholder="•••••••••" />
            </div>
          </div>
          <Button variant="outline">Update Password</Button>
        </div>
      </div>
    </div>
  )
}
