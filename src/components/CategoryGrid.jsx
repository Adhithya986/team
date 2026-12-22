import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Flame,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react'
import { CATEGORY_CARDS, PRODUCTS, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

export default function CategoryGrid() {
  const { user, cartCount, cartTotal } = useCart()

  const topDeals = PRODUCTS.filter((p) => p.isDeal)
    .map((p) => ({
      ...p,
      discountPct:
        p.originalPrice > p.price
          ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
          : 0,
    }))
    .sort((a, b) => b.discountPct - a.discountPct)

  const maxDiscount = topDeals[0]?.discountPct || 0
  const dealPreview = topDeals.slice(0, 2)

  return (
    <section
      aria-label="Shop by category"
      className="relative z-20 max-w-[1500px] mx-auto px-3 sm:px-5 -mt-10 sm:-mt-14 lg:-mt-20"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORY_CARDS.map((card) => {
          if (card.type === 'auth') {
            return (
              <div key={card.id} className="flex flex-col gap-4 h-full">
                {/* Account / Cart Hub Card */}
                <div className="rounded-2xl overflow-hidden bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.06)] hover:shadow-[0_10px_28px_rgba(15,17,17,0.10)] transition-shadow flex flex-col">
                  <div className="bg-gradient-to-br from-[#131921] via-[#232F3E] to-[#005969] p-5 text-white">
                    {user ? (
                      <>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF9900] mb-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Welcome back</span>
                        </div>
                        <h2 className="text-[20px] font-bold leading-snug">
                          Hi, {user.name.split(' ')[0]}
                        </h2>
                        <p className="text-[12.5px] text-gray-200 mt-1">
                          {cartCount > 0 ? (
                            <>
                              <span className="font-bold text-white">
                                {cartCount}
                              </span>{' '}
                              {cartCount === 1 ? 'item' : 'items'} in cart ·{' '}
                              <span className="font-bold text-[#FFD814]">
                                {formatPrice(cartTotal)}
                              </span>
                            </>
                          ) : (
                            'Your cart is ready for your next find.'
                          )}
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF9900] mb-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Personal Hub</span>
                        </span>
                        <h2 className="text-[19px] font-bold leading-snug">
                          Sign in for your best experience
                        </h2>
                        <p className="text-[12px] text-gray-200/90 mt-1">
                          Track orders, unlock fast checkout, and get tailored
                          picks.
                        </p>
                      </>
                    )}
                  </div>

                  <div className="p-4 flex flex-col gap-2">
                    {user ? (
                      <>
                        <Link
                          to="/cart"
                          className="w-full text-center py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-bold transition-colors"
                        >
                          Go to Cart ({cartCount})
                        </Link>
                        {cartCount > 0 && (
                          <Link
                            to="/checkout"
                            className="w-full text-center py-1.5 px-4 rounded-full border border-gray-300 hover:bg-gray-50 text-[#0F1111] text-[12px] font-medium transition-colors"
                          >
                            Proceed to Checkout
                          </Link>
                        )}
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="w-full text-center py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-bold transition-colors"
                        >
                          Sign in securely
                        </Link>
                        <Link
                          to="/login"
                          className="text-center text-[12px] text-[#007185] hover:text-[#C7511F] hover:underline py-0.5"
                        >
                          New here? Create an account
                        </Link>
                      </>
                    )}
                  </div>
                </div>

                {/* Prime Mini Spotlight Card */}
                <Link
                  to="/search?prime=true"
                  className="group rounded-2xl bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.06)] hover:shadow-[0_10px_28px_rgba(15,17,17,0.10)] hover:-translate-y-0.5 transition-all p-5 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#00A8E1]/12 text-[#00A8E1] shrink-0">
                        <ShoppingBag className="w-5 h-5" />
                      </span>
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#131921] text-[10px] font-bold text-[#00A8E1]">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        prime
                      </span>
                    </div>
                    <h3 className="mt-3 text-[15px] font-bold text-[#0F1111] leading-snug">
                      Fast Prime Delivery
                    </h3>
                    <p className="text-[12px] text-[#565959] mt-0.5 leading-relaxed">
                      Free next-day shipping on top-rated tech, home &amp;
                      essentials.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#007185] group-hover:text-[#C7511F]">
                    Explore Prime items
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            )
          }

          if (card.id === 'prime-deals') {
            return (
              <div
                key={card.id}
                className="group/card rounded-2xl bg-gradient-to-b from-[#FFF5F5] to-white border border-[#CC0C39]/15 shadow-[0_4px_20px_rgba(15,17,17,0.06)] hover:shadow-[0_12px_30px_rgba(204,12,57,0.12)] hover:-translate-y-0.5 transition-all p-5 flex flex-col h-full"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#CC0C39] text-white text-[11px] font-bold">
                    <Zap className="w-3 h-3 fill-white" />
                    Up to {maxDiscount}% off
                  </span>
                  <Flame className="w-4 h-4 text-[#CC0C39]" />
                </div>
                <h2 className="text-[19px] font-bold text-[#0F1111] leading-snug mb-3">
                  {card.title}
                </h2>

                <div className="grid grid-cols-1 gap-2.5 flex-1">
                  {dealPreview.map((deal) => (
                    <Link
                      key={deal.id}
                      to={`/product/${deal.id}`}
                      className="group flex items-center gap-3 p-2 rounded-xl bg-white border border-black/[0.06] hover:border-[#CC0C39]/30 transition-colors"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F7F8F8] shrink-0">
                        <img
                          src={deal.image}
                          alt={deal.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10.5px] font-bold text-[#CC0C39]">
                          {deal.discountPct}% off
                        </span>
                        <p className="text-[12px] font-medium text-[#0F1111] line-clamp-1 group-hover:text-[#C7511F]">
                          {deal.title}
                        </p>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="text-[13.5px] font-bold text-[#0F1111]">
                            {formatPrice(deal.price)}
                          </span>
                          <span className="text-[10.5px] text-[#565959] line-through">
                            {formatPrice(deal.originalPrice)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to={card.ctaLink}
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#CC0C39] hover:text-[#99082A]"
                >
                  {card.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-0.5" />
                </Link>
              </div>
            )
          }

          if (card.type === 'quad') {
            return (
              <div
                key={card.id}
                className="group/card rounded-2xl bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.06)] hover:shadow-[0_12px_30px_rgba(15,17,17,0.10)] hover:-translate-y-0.5 transition-all p-5 flex flex-col h-full"
              >
                <h2 className="text-[19px] font-bold text-[#0F1111] leading-snug mb-3.5">
                  {card.title}
                </h2>
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {card.items.map((item) => (
                    <Link
                      key={item.label}
                      to={item.link}
                      className="group flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F6F6] rounded-xl ring-1 ring-black/[0.04]">
                        <img
                          src={item.image}
                          alt={item.label}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="mt-1.5 text-[12px] font-medium leading-tight text-[#0F1111] line-clamp-1 group-hover:text-[#C7511F] transition-colors">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  to={card.ctaLink}
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#007185] hover:text-[#C7511F]"
                >
                  {card.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-0.5" />
                </Link>
              </div>
            )
          }

          return (
            <div
              key={card.id}
              className="group/card rounded-2xl bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.06)] hover:shadow-[0_12px_30px_rgba(15,17,17,0.10)] hover:-translate-y-0.5 transition-all p-5 flex flex-col h-full"
            >
              <h2 className="text-[19px] font-bold text-[#0F1111] leading-snug mb-3.5">
                {card.title}
              </h2>
              <Link
                to={card.ctaLink}
                className="flex-1 overflow-hidden bg-[#F4F6F6] rounded-xl ring-1 ring-black/[0.04] min-h-[220px] group relative"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link
                to={card.ctaLink}
                className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#007185] hover:text-[#C7511F]"
              >
                {card.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-0.5" />
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}
