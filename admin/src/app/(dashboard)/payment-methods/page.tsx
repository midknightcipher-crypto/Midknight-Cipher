"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PaymentMethodsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payment Methods</h1>
        <p className="text-muted-foreground">Manage payment gateways and methods</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Payment method configuration features coming soon. This will allow you to manage payment gateways (Razorpay, Stripe, etc.), configure COD availability, and monitor transaction health.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
