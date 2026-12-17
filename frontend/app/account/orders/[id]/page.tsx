import Link from 'next/link'
import { useOrderById } from '@/hooks/use-orders'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CheckCircle, Truck, Home } from 'lucide-react'
import { brand } from '@/config/brand'

interface OrderDetailPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: OrderDetailPageProps) {
  return {
    title: `Order Details - ${brand.name}`,
    description: 'View your order details.',
  }
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { data: order, isLoading } = useOrderById(params.id)

  if (isLoading) {
    return (
      <div className="section">
        <div className="container-custom">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!order) {
    notFound()
  }

  const statusSteps = [
    { key: 'pending', label: 'Pending', icon: CheckCircle },
    { key: 'processing', label: 'Processing', icon: Truck },
    { key: 'shipped', label: 'Shipped', icon: Truck },
    { key: 'delivered', label: 'Delivered', icon: Home },
  ]

  const currentStatusIndex = statusSteps.findIndex(step => step.key === order.status)

  return (
    <div className="section">
      <div className="container-custom">
        <div className="mb-8">
          <Link href="/account/orders" className="text-sm text-accent hover:underline mb-4 block">
            ← Back to Orders
          </Link>
          <h1 className="text-heading mb-2">Order {order.order_number}</h1>
          <p className="text-body">
            Placed on {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>

        {/* Order Status Timeline */}
        <div className="bg-card border border-border rounded-sm p-6 mb-8">
          <h2 className="text-lg font-semibold mb-6">Order Status</h2>
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => {
              const isCompleted = index <= currentStatusIndex
              const isCurrent = index === currentStatusIndex
              const Icon = step.icon

              return (
                <div key={step.key} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`text-sm mt-2 ${isCurrent ? 'font-semibold' : 'text-muted-foreground'}`}>
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-card border border-border rounded-sm p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Items</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-4 border-b border-border last:border-0">
                <div>
                  <p className="font-medium">{item.product_name}</p>
                  <p className="text-sm text-muted-foreground">{item.variant_description}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">₹{item.total_price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-card border border-border rounded-sm p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
          <div className="text-sm">
            <p className="text-muted-foreground">Shipping Address ID: {order.shipping_address_id}</p>
            <p className="text-muted-foreground">Billing Address ID: {order.billing_address_id}</p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-card border border-border rounded-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{order.subtotal.toLocaleString()}</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Discount</span>
                <span className="text-accent">-₹{order.discount_amount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {order.shipping_amount === 0 ? 'FREE' : `₹${order.shipping_amount.toLocaleString()}`}
              </span>
            </div>
            {order.tax_amount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span>₹{order.tax_amount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span>₹{order.total_amount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
