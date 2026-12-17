'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore, useCartTotal } from '@/stores/cart-store'
import { useCreateOrder } from '@/hooks/use-orders'
import { useAuthGuard } from '@/hooks/use-auth-guard'
import { useAddresses } from '@/hooks/use-addresses'
import { brand } from '@/config/brand'
import { Button } from '@/components/ui/button'
import { CreditCard, Truck } from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart } = useCartStore()
  const cartTotal = useCartTotal()
  const createOrder = useCreateOrder()
  const { requireAuth } = useAuthGuard()
  const { data: addresses } = useAddresses()
  const [step, setStep] = useState(1)
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null)
  const [shippingCost, setShippingCost] = useState(0)

  // Require authentication to access checkout
  useEffect(() => {
    requireAuth()
  }, [requireAuth])

  // Set default address
  useEffect(() => {
    if (addresses && addresses.length > 0) {
      const defaultAddr = addresses.find(a => a.is_default)
      setSelectedAddress(defaultAddr?.id || addresses[0].id)
    }
  }, [addresses])

  // Calculate shipping cost
  useEffect(() => {
    if (cartTotal >= 999) {
      setShippingCost(0)
    } else {
      setShippingCost(99)
    }
  }, [cartTotal])

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-heading mb-4">Checkout</h1>
        <p className="text-body mb-6">Your cart is empty</p>
        <button onClick={() => router.push('/shop')} className="px-6 py-3 bg-accent text-white rounded hover:bg-accent/90">
          Continue Shopping
        </button>
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert('Please select a shipping address')
      return
    }

    try {
      const orderData = {
        shipping_address_id: selectedAddress,
        billing_address_id: selectedAddress,
        items: cart.items.map(item => ({
          variant_id: item.variantId,
          product_name: item.product?.name || '',
          variant_description: `${item.variant?.color} - ${item.variant?.size}`,
          quantity: item.quantity,
          unit_price: item.priceAtAdd,
          total_price: item.priceAtAdd * item.quantity,
          discount_amount: 0
        })),
        subtotal: cartTotal,
        discount_amount: 0,
        shipping_amount: shippingCost,
        tax_amount: 0,
        total_amount: cartTotal + shippingCost
      }

      const order = await createOrder.mutateAsync(orderData)
      router.push(`/order/success?orderId=${order.id}`)
    } catch (error) {
      console.error('Order creation failed:', error)
      alert('Failed to place order. Please try again.')
    }
  }

  const finalTotal = cartTotal + shippingCost

  return (
    <div className="container-custom py-20">
      <h1 className="text-heading mb-8">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          {/* Shipping Address */}
          <div className="p-6 border border-border rounded">
            <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
            {addresses && addresses.length > 0 ? (
              <div className="space-y-3">
                {addresses.map((address) => (
                  <div
                    key={address.id}
                    onClick={() => setSelectedAddress(address.id)}
                    className={`p-4 border rounded cursor-pointer transition-colors ${
                      selectedAddress === address.id
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent'
                    }`}
                  >
                    <p className="font-semibold">{address.full_name}</p>
                    <p className="text-sm text-muted">{address.phone}</p>
                    <p className="text-sm mt-1">{address.address_line1}</p>
                    {address.address_line2 && <p className="text-sm">{address.address_line2}</p>}
                    <p className="text-sm">{address.city}, {address.state} - {address.postal_code}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted mb-4">No addresses saved</p>
                <Button onClick={() => router.push('/account/addresses')}>
                  Add Address
                </Button>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="p-6 border border-border rounded">
            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
            <div className="space-y-3">
              <div className="p-4 border border-border rounded flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium">Razorpay</p>
                  <p className="text-sm text-muted">Pay securely with cards, UPI, Net Banking</p>
                </div>
              </div>
              <p className="text-xs text-muted">
                <Truck className="h-4 w-4 inline mr-1" />
                {shippingCost === 0 ? 'Free shipping on orders above ₹999' : `₹${shippingCost} shipping`}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 border border-border rounded h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.product?.name} x {item.quantity}</span>
                <span>₹{(item.priceAtAdd * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 pt-4 border-t border-border">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-2 border-t border-border">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString()}</span>
            </div>
          </div>
          <Button
            onClick={handlePlaceOrder}
            disabled={createOrder.isPending || !selectedAddress}
            className="w-full mt-6"
          >
            {createOrder.isPending ? 'Processing...' : 'Place Order'}
          </Button>
        </div>
      </div>
    </div>
  )
}
