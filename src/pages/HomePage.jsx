import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, Star, Truck } from 'lucide-react'
import HeroCarousel from '../components/HeroCarousel'
import CategoryGrid from '../components/CategoryGrid'
import { PRODUCTS, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

function ShelfRow({ title, seeAllLink, seeAllLabel = 'See all deals', products, showDiscount = false }) {
  const scrollRef = useRef(null)
  const { addToCart } = useCart()
  const [addedId, setAddedId] = useState(null)

  const scroll = (dir) => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: dir * 560,
      behavior: 'smooth',
    })
  }

  const handleQuickAdd = (e, product) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    setAddedId(product.id)
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr))
    }, 1200)
  }

  return (
    <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-5">
      <div className="bg-white p-5 shadow-sm relative group/shelf">
        <div className="flex flex-wrap items-baseline gap-3 mb-4">
          <h2 className="text-[20px] font-bold text-[#0F1111]">{title}</h2>
          <Link
            to={seeAllLink}
            className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline"
          >
            {seeAllLabel}
          </Link>
        </div>

        {/* Left scroll button */}
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Scroll ${title} left`}
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-20 items-center justify-center bg-white/95 hover:bg-white shadow-md rounded-r-[4px] border border-gray-200 text-[#0F1111] opacity-0 group-hover/shelf:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
        >
          {products.map((product) => {
            const discountPct =
              product.originalPrice && product.originalPrice > product.price
                ? Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
                  )
                : 0
            const isAdded = addedId === product.id

            return (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="w-[205px] sm:w-[220px] shrink-0 flex flex-col justify-between border border-transparent hover:border-gray-200 rounded-[4px] p-2.5 transition-colors group"
              >
                <div>
                  <div className="aspect-square w-full bg-[#F7F8F8] rounded-[4px] overflow-hidden mb-2.5 relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.isPrime && (
                      <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[2px] bg-[#232F3E]/90 text-[10px] font-bold text-[#00A8E1]">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        prime
                      </span>
                    )}
                  </div>

                  {showDiscount && discountPct > 0 && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="px-1.5 py-0.5 rounded-[2px] bg-[#CC0C39] text-white text-[11px] font-bold">
                        {discountPct}% off
                      </span>
                      <span className="text-[11px] font-bold text-[#CC0C39]">
                        Limited time deal
                      </span>
                    </div>
                  )}

                  <h3 className="text-[13px] text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F]">
                    {product.title}
                  </h3>

                  <div className="mt-1 flex items-center gap-1">
                    <span className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#0F1111]">
                      <Star className="w-3.5 h-3.5 fill-[#FFA41C] text-[#FFA41C]" />
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-[11px] text-[#007185]">
                      ({product.reviewCount.toLocaleString('en-IN')})
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-[17px] font-bold text-[#0F1111]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-[11px] text-[#565959] line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleQuickAdd(e, product)}
                  className={`mt-2.5 w-full py-1.5 px-3 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    isAdded
                      ? 'bg-[#067D62] text-white'
                      : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]'
                  }`}
                >
                  {isAdded ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </Link>
            )
          })}
        </div>

        {/* Right scroll button */}
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Scroll ${title} right`}
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-20 items-center justify-center bg-white/95 hover:bg-white shadow-md rounded-l-[4px] border border-gray-200 text-[#0F1111] opacity-0 group-hover/shelf:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { user } = useCart()

  const deals = PRODUCTS.filter((p) => p.isDeal)
  const electronicsAndTech = PRODUCTS.filter(
    (p) => p.category === 'Electronics' || p.category === 'Sports & Outdoors'
  )
  const homeAndLifestyle = PRODUCTS.filter(
    (p) =>
      p.category === 'Home & Kitchen' ||
      p.category === 'Fashion' ||
      p.category === 'Beauty & Personal Care'
  )
  const curated = PRODUCTS.slice(0, 6)

  return (
    <main className="pb-6">
      <HeroCarousel />
      <CategoryGrid />

      <ShelfRow
        title="Today's Deals"
        seeAllLink="/search?deal=true"
        seeAllLabel="See all deals"
        products={deals}
        showDiscount
      />

      <ShelfRow
        title="Top Picks in Electronics & Fitness"
        seeAllLink="/search?category=Electronics"
        seeAllLabel="Explore electronics"
        products={electronicsAndTech}
      />

      {/* Mid-page Prime Strip */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-5">
        <div
          className="rounded-[2px] px-6 sm:px-10 py-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
          style={{
            background:
              'linear-gradient(95deg, #131921 0%, #232F3E 55%, #007185 100%)',
          }}
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-full bg-[#00A8E1]/20 border border-[#00A8E1]/40 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-[#00A8E1]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold leading-tight">
                Free Next-Day Delivery with{' '}
                <span className="text-[#00A8E1]">prime</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 mt-1">
                Browse Prime-eligible electronics, home essentials, books, and
                everyday favorites across India.
              </p>
            </div>
          </div>
          <Link
            to="/search?prime=true"
            className="px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-sm font-semibold whitespace-nowrap transition-colors"
          >
            Shop Prime Picks
          </Link>
        </div>
      </section>

      <ShelfRow
        title="Refresh Your Home, Style & Daily Routine"
        seeAllLink={`/search?category=${encodeURIComponent('Home & Kitchen')}`}
        seeAllLabel="See more"
        products={homeAndLifestyle}
      />

      {/* Compact Recommendation Grid */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-5">
        <div className="bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-[20px] font-bold text-[#0F1111]">
              Inspired by your browsing history
            </h2>
            <Link
              to="/search"
              className="text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline"
            >
              View full catalog
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {curated.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group flex flex-col"
              >
                <div className="aspect-square bg-[#F7F8F8] rounded-[4px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="mt-2 text-[12px] text-[#007185] group-hover:text-[#C7511F] line-clamp-2 leading-snug">
                  {item.title}
                </span>
                <span className="mt-1 text-[14px] font-bold text-[#0F1111]">
                  {formatPrice(item.price)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Sign-In Callout */}
      {!user && (
        <section className="mt-5 bg-white border-y border-gray-200 py-8 px-4 text-center">
          <h2 className="text-lg font-bold text-[#0F1111]">
            See personalized recommendations
          </h2>
          <Link
            to="/login"
            className="inline-block mt-3 px-14 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-semibold transition-colors"
          >
            Sign in
          </Link>
          <p className="mt-2 text-[11px] text-[#0F1111]">
            New customer?{' '}
            <Link
              to="/login"
              className="text-[#007185] hover:text-[#C7511F] hover:underline"
            >
              Start here.
            </Link>
          </p>
        </section>
      )}
    </main>
  )
}
