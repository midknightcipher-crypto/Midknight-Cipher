import Link from 'next/link'
import { mockOrders } from '@/data/mock-orders'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CheckCircle, Package, Truck, Home } from 'lucide-react'

interface OrderDetailPageProps {
  params: {
    id: string
  }
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const order = mockOrders.find(o => o.id === params.id)

  if (!order) {
    notFound()
  }

  const statusSteps = [
    { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
    { key: 'shipped', label: 'Shipped', icon: Truck },
    { key: 'delivered', label: 'Delivered', icon: Home },
  ]

  const currentStatusIndex = statusSteps.findIndex(step => step.key === order.status)

  return (
    <div className="section">
      <div className="container-custom">
        <div className="mb-8">
          <Link href="/account/orders" className="text-sm text-primary hover:underline mb-4 block">
            ← Back to Orders
          </Link>
          <h1 className="text-heading mb-2">Order {order.orderNumber}</h1>
          <p className="text-body">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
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
                      isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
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
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-sm text-muted-foreground">{item.variantDescription}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">₹{item.totalPrice.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-card border border-border rounded-sm p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
          {order.shippingAddress && (
            <div className="text-sm">
              <p className="font-medium">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.addressLine1}</p>
              {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
              <p className="mt-2">{order.shippingAddress.phone}</p>
            </div>
          )}
        </div>

        {/* Tracking Information */}
        {order.shipment && (
          <div className="bg-card border border-border rounded-sm p-6 mb-8">
            <h2 className="text-lg font-semibold mb-4">Tracking Information</h2>
            <div className="space-y-2 text-sm">
              <p><span className="text-muted-foreground">Carrier:</span> {order.shipment.provider}</p>
              <p><span className="text-muted-foreground">Tracking Number:</span> {order.shipment.trackingNumber}</p>
              {order.shipment.trackingUrl && (
                <p>
                  <span className="text-muted-foreground">Track:</span>{' '}
                  <a href={order.shipment.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    View on {order.shipment.provider}
                  </a>
                </p>
              )}
              {order.shipment.estimatedDelivery && (
                <p><span className="text-muted-foreground">Estimated Delivery:</span> {order.shipment.estimatedDelivery}</p>
              )}
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="bg-card border border-border rounded-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{order.subtotal.toLocaleString()}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Discount</span>
                <span className="text-primary">-₹{order.discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {order.shippingAmount === 0 ? 'FREE' : `₹${order.shippingAmount.toLocaleString()}`}
              </span>
            </div>
            {order.taxAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span>₹{order.taxAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
              <span>Total</span>
              <span>₹{order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
