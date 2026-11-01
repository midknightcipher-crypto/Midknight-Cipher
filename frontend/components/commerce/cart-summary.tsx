import { Cart } from '@/types'

interface CartSummaryProps {
  cart: Cart
}

export function CartSummary({ cart }: CartSummaryProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>₹{cart.subtotal.toLocaleString()}</span>
      </div>

      {cart.discountAmount > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Discount</span>
          <span className="text-accent font-medium">-₹{cart.discountAmount.toLocaleString()}</span>
        </div>
      )}

      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Shipping</span>
        <span>
          {cart.shippingAmount === 0 ? (
            <span className="text-success font-medium">FREE</span>
          ) : (
            `₹${cart.shippingAmount.toLocaleString()}`
          )}
        </span>
      </div>

      {cart.taxAmount > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span>₹{cart.taxAmount.toLocaleString()}</span>
        </div>
      )}

      <div className="pt-3 border-t border-border">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>₹{cart.totalAmount.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
