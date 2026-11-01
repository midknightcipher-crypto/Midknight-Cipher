import Link from 'next/link'
import { mockOrders } from '@/data/mock-orders'
import { Button } from '@/components/ui/button'

export default function OrdersPage() {
  return (
    <div className="section">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-heading mb-2">My Orders</h1>
          <p className="text-body">View and track your orders</p>
        </div>

        {mockOrders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No orders yet</p>
            <Link href="/shop">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div key={order.id} className="bg-card border border-border rounded-sm p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="font-semibold">{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">₹{order.totalAmount.toLocaleString()}</span>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.productName} ({item.variantDescription}) × {item.quantity}</span>
                    <span>₹{item.totalPrice.toLocaleString()}</span>
                  </div>
                ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4 mt-4">
                  <Link href={`/account/orders/${order.id}`} className="text-sm text-primary hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
