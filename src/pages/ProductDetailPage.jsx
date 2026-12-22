import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Star } from 'lucide-react'
import { PRODUCTS, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

/**
 * Product Detail Page (Integration Stub)
 * Owner: Shiva (branch: feat/catalog-and-pdp)
 *
 * Replace this stub with image gallery thumbnails, quantity selector,
 * technical specs table, and full customer reviews section.
 */
export default function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const product = PRODUCTS.find((p) => String(p.id) === String(id))

  if (!product) {
    return (
      <main className="max-w-[900px] mx-auto px-4 py-12 text-center min-h-[60vh]">
        <div className="bg-white border border-gray-200 rounded-[4px] p-10">
          <h1 className="text-xl font-bold text-[#0F1111]">Product not found</h1>
          <p className="mt-2 text-sm text-[#565959]">
            We couldn&apos;t find a product with ID <code>{id}</code>.
          </p>
          <Link
            to="/"
            className="inline-block mt-4 px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111]"
          >
            Back to Home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-[1200px] mx-auto px-4 py-6 min-h-[60vh]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/search"
          className="inline-flex items-center gap-1.5 text-sm text-[#007185] hover:text-[#C7511F] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to catalog
        </Link>
        <span className="text-xs px-2.5 py-1 rounded-full bg-white text-[#565959] border border-gray-300">
          Stub for Shiva — <code className="font-mono">feat/catalog-and-pdp</code>
        </span>
      </div>

      <div className="bg-white border border-gray-200 rounded-[4px] p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-square bg-[#F7F8F8] rounded-[4px] overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <p className="text-xs font-semibold text-[#007185] uppercase tracking-wide">
            {product.brand} • {product.category}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#0F1111] leading-snug">
            {product.title}
          </h1>
          <div className="mt-2 flex items-center gap-1.5 text-sm">
            <Star className="w-4 h-4 fill-[#FFA41C] text-[#FFA41C]" />
            <span className="font-bold">{product.rating.toFixed(1)}</span>
            <span className="text-[#007185]">
              ({product.reviewCount.toLocaleString('en-IN')} ratings)
            </span>
          </div>
          <hr className="my-4 border-gray-200" />
          <div className="flex items-baseline gap-2.5">
            <span className="text-3xl font-bold text-[#0F1111]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-[#565959] line-through">
                MRP {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {product.isPrime && (
            <div className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#00A8E1]">
              <Check className="w-4 h-4 stroke-[3]" />
              prime Free Delivery
            </div>
          )}
          <p className="mt-4 text-sm text-[#0F1111] leading-relaxed">
            {product.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="px-7 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-sm font-semibold cursor-pointer"
            >
              Add to Cart
            </button>
            <Link
              to="/cart"
              className="px-7 py-2.5 rounded-full bg-[#FFA41C] hover:bg-[#FA8900] text-[#0F1111] text-sm font-semibold"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
