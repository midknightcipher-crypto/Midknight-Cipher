"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventory</h1>
        <p className="text-muted-foreground">Manage your product inventory</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Inventory management features coming soon. This will allow you to track stock levels, set low stock alerts, and manage inventory across all product variants.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
