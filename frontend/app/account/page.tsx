'use client'

import Link from 'next/link'
import { useOrders } from '@/hooks/use-orders'
import { Package, MapPin, Heart, LogOut } from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { useRouter } from 'next/navigation'
import { brand } from '@/config/brand'

export default function AccountPage() {
  const { data: orders, isLoading } = useOrders()
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const router = useRouter()

  const handleLogout = () => {
    clearAuth()
    router.push('/')
  }

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-8">My Account</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-2">
          <Link
            href="/account"
            className="flex items-center gap-3 p-4 bg-card rounded-lg font-semibold border border-accent"
          >
            <Package className="w-5 h-5" />
            Orders
          </Link>
          <Link
            href="/account/addresses"
            className="flex items-center gap-3 p-4 hover:bg-card rounded-lg transition-colors"
          >
            <MapPin className="w-5 h-5" />
            Addresses
          </Link>
          <Link
            href="/wishlist"
            className="flex items-center gap-3 p-4 hover:bg-card rounded-lg transition-colors"
          >
            <Heart className="w-5 h-5" />
            Wishlist
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-4 hover:bg-card rounded-lg transition-colors w-full text-left"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2">
          <section>
            <h2 className="text-xl font-semibold mb-4">Order History</h2>
            {isLoading ? (
              <p>Loading...</p>
            ) : orders && orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="p-4 border border-border rounded">
                    <div className="flex justify-between">
                      <span className="font-semibold">{order.order_number}</span>
                      <span className="px-3 py-1 bg-card rounded text-sm">{order.status}</span>
                    </div>
                    <p className="text-sm text-muted mt-2">₹{order.total_amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No orders yet</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
