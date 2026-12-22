import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

/**
 * Cart Page (Integration Stub)
 * Owner: Adhithya (branch: feat/cart-and-checkout)
 *
 * Replace this stub with full quantity steppers, save-for-later, gift option,
 * and styled empty-cart experience.
 */
export default function CartPage() {
  const { cartItems, cartCount, cartTotal, removeFromCart } = useCart()

  return (
    <main className="max-w-[1100px] mx-auto px-4 py-6 min-h-[60vh]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h1 className="text-2xl font-bold text-[#0F1111]">Shopping Cart</h1>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white text-[#565959] border border-gray-300">
          Stub for Adhithya —{' '}
          <code className="font-mono">feat/cart-and-checkout</code>
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-[4px] p-10 text-center">
          <ShoppingCart className="w-12 h-12 mx-auto text-gray-400" />
          <h2 className="mt-3 text-lg font-bold text-[#0F1111]">
            Your Mini Amazon Cart is empty
          </h2>
          <Link
            to="/"
            className="inline-block mt-4 px-6 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111]"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-[4px] divide-y divide-gray-200">
            {cartItems.map((item) => (
              <div key={item.id} className="p-4 flex gap-4 items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-[4px] bg-[#F7F8F8] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.id}`}
                    className="text-sm font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-1"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-[#565959] mt-0.5">
                    Qty: {item.quantity}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-1 text-xs text-[#007185] hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
                <div className="text-sm font-bold text-[#0F1111] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-gray-200 rounded-[4px] p-5 h-fit">
            <p className="text-base text-[#0F1111]">
              Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}):{' '}
              <span className="font-bold">{formatPrice(cartTotal)}</span>
            </p>
            <Link
              to="/checkout"
              className="mt-4 block w-full text-center py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111]"
            >
              Proceed to Buy
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
