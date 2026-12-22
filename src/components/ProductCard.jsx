import { Link } from 'react-router-dom'
import { Check, Star } from 'lucide-react'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

/**
 * Reusable Product Card (Placeholder Stub)
 * Owner: Shiva (branch: feat/catalog-and-pdp)
 *
 * Replace/enhance this component with your full card layout, badge polish,
 * and wishlist/rating details on `feat/catalog-and-pdp`.
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  if (!product) return null

  return (
    <article className="bg-white border border-gray-200 rounded-[4px] p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
      <Link to={`/product/${product.id}`} className="group block">
        <div className="aspect-square w-full bg-[#F7F8F8] rounded-[4px] overflow-hidden mb-3">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-sm font-medium text-[#0F1111] line-clamp-2 group-hover:text-[#C7511F]">
          {product.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-1 text-xs">
          <Star className="w-3.5 h-3.5 fill-[#FFA41C] text-[#FFA41C]" />
          <span className="font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-[#007185]">
            ({product.reviewCount.toLocaleString('en-IN')})
          </span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#0F1111]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#565959] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        {product.isPrime && (
          <div className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-bold text-[#00A8E1]">
            <Check className="w-3 h-3 stroke-[3]" />
            <span>prime</span>
          </div>
        )}
      </Link>
      <button
        type="button"
        onClick={() => addToCart(product, 1)}
        className="mt-3 w-full py-1.5 px-3 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-xs font-semibold cursor-pointer transition-colors"
      >
        Add to Cart
      </button>
    </article>
  )
}
