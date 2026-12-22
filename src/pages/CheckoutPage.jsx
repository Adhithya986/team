import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

/**
 * Checkout Page (Integration Stub)
 * Owner: Adhithya (branch: feat/cart-and-checkout)
 *
 * Replace this stub with the shipping address form, mock payment selector,
 * and Order Placed confirmation screen.
 */
export default function CheckoutPage() {
  const { cartCount, cartTotal } = useCart()

  return (
    <main className="max-w-[900px] mx-auto px-4 py-8 min-h-[60vh]">
      <div className="bg-white border border-gray-200 rounded-[4px] p-8 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EAEDED] text-[#232F3E]">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="mt-3 text-2xl font-bold text-[#0F1111]">Checkout</h1>
        <p className="mt-2 text-sm text-[#565959]">
          Assigned to <strong>Adhithya</strong> (Repo Lead) on{' '}
          <code className="font-mono bg-[#EAEDED] px-1.5 py-0.5 rounded">
            feat/cart-and-checkout
          </code>
          .
        </p>
        <p className="mt-3 text-sm text-[#0F1111]">
          Current cart summary: <strong>{cartCount}</strong>{' '}
          {cartCount === 1 ? 'item' : 'items'} —{' '}
          <strong>{formatPrice(cartTotal)}</strong>
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            to="/cart"
            className="px-5 py-2 rounded-full border border-gray-300 text-sm font-medium hover:bg-gray-50"
          >
            Back to Cart
          </Link>
          <Link
            to="/"
            className="px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111]"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  )
}
