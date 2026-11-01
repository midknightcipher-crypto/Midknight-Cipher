import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export function ContactSection() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Contact Information</h2>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" type="tel" placeholder="+91 98765 43210" />
      </div>
    </div>
  )
}

export function ShippingAddressSection() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Shipping Address</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" placeholder="+91 98765 43210" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="addressLine1">Address Line 1</Label>
        <Input id="addressLine1" placeholder="123 Street Name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="addressLine2">Address Line 2 (Optional)</Label>
        <Input id="addressLine2" placeholder="Apartment 4B" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" placeholder="Mumbai" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Input id="state" placeholder="Maharashtra" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="postalCode">Postal Code</Label>
          <Input id="postalCode" placeholder="400001" />
        </div>
      </div>
    </div>
  )
}

export function PaymentSection() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Payment Method</h2>
      <div className="space-y-3">
        <label className="flex items-center space-x-3 p-4 border border-border rounded-sm cursor-pointer hover:border-accent transition-colors">
          <input type="radio" name="payment" className="w-4 h-4" defaultChecked />
          <div>
            <p className="font-medium">UPI / Google Pay / PhonePe</p>
            <p className="text-sm text-muted-foreground">Pay instantly using your UPI ID</p>
          </div>
        </label>
        <label className="flex items-center space-x-3 p-4 border border-border rounded-sm cursor-pointer hover:border-accent transition-colors">
          <input type="radio" name="payment" className="w-4 h-4" />
          <div>
            <p className="font-medium">Credit / Debit Card</p>
            <p className="text-sm text-muted-foreground">Visa, Mastercard, RuPay</p>
          </div>
        </label>
        <label className="flex items-center space-x-3 p-4 border border-border rounded-sm cursor-pointer hover:border-accent transition-colors">
          <input type="radio" name="payment" className="w-4 h-4" />
          <div>
            <p className="font-medium">Net Banking</p>
            <p className="text-sm text-muted-foreground">All major banks supported</p>
          </div>
        </label>
        <label className="flex items-center space-x-3 p-4 border border-border rounded-sm cursor-pointer hover:border-accent transition-colors">
          <input type="radio" name="payment" className="w-4 h-4" />
          <div>
            <p className="font-medium">Cash on Delivery</p>
            <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
          </div>
        </label>
      </div>
    </div>
  )
}
