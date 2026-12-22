import { Link } from 'react-router-dom'
import { ShoppingBag, Sparkles } from 'lucide-react'
import { CATEGORY_CARDS } from '../data/products'
import { useCart } from '../context/CartContext'

export default function CategoryGrid() {
  const { user, cartCount } = useCart()

  return (
    <section
      aria-label="Shop by category"
      className="relative z-20 max-w-[1500px] mx-auto px-3 sm:px-5 -mt-14 sm:-mt-28 lg:-mt-44"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORY_CARDS.map((card) => {
          if (card.type === 'auth') {
            return (
              <div
                key={card.id}
                className="flex flex-col gap-4 h-full"
              >
                <div className="bg-white p-5 shadow-sm flex flex-col justify-between">
                  {user ? (
                    <>
                      <div>
                        <div className="flex items-center gap-2 text-[#007185] text-xs font-semibold mb-1">
                          <Sparkles className="w-4 h-4" />
                          <span>Welcome back</span>
                        </div>
                        <h2 className="text-[20px] font-bold text-[#0F1111] leading-snug">
                          Hi, {user.name.split(' ')[0]}
                        </h2>
                        <p className="text-xs text-[#565959] mt-1">
                          You have {cartCount}{' '}
                          {cartCount === 1 ? 'item' : 'items'} in your cart
                          ready for checkout.
                        </p>
                      </div>
                      <Link
                        to="/cart"
                        className="mt-4 w-full text-center py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-medium transition-colors"
                      >
                        Go to Cart ({cartCount})
                      </Link>
                    </>
                  ) : (
                    <>
                      <h2 className="text-[20px] font-bold text-[#0F1111] leading-snug">
                        Sign in for your best experience
                      </h2>
                      <Link
                        to="/login"
                        className="mt-4 w-full text-center py-2 px-4 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-medium transition-colors"
                      >
                        Sign in securely
                      </Link>
                    </>
                  )}
                </div>

                <Link
                  to="/search?prime=true"
                  className="bg-white p-5 shadow-sm flex-1 flex flex-col justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#00A8E1]/10 text-[#00A8E1]">
                      <ShoppingBag className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#0F1111] leading-tight">
                        Fast Prime Delivery
                      </p>
                      <p className="text-xs text-[#565959]">
                        Free next-day shipping on top picks
                      </p>
                    </div>
                  </div>
                  <span className="mt-3 text-[13px] text-[#007185] group-hover:text-[#C7511F] group-hover:underline">
                    Explore Prime items
                  </span>
                </Link>
              </div>
            )
          }

          if (card.type === 'quad') {
            return (
              <div
                key={card.id}
                className="bg-white p-5 shadow-sm flex flex-col h-full"
              >
                <h2 className="text-[20px] font-bold text-[#0F1111] leading-snug mb-3">
                  {card.title}
                </h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 flex-1">
                  {card.items.map((item) => (
                    <Link
                      key={item.label}
                      to={item.link}
                      className="group flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F8F8] rounded-[2px]">
                        <img
                          src={item.image}
                          alt={item.label}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="mt-1.5 text-[12px] leading-tight text-[#0F1111] line-clamp-1 group-hover:text-[#C7511F]">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  to={card.ctaLink}
                  className="mt-4 text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline"
                >
                  {card.ctaLabel}
                </Link>
              </div>
            )
          }

          return (
            <div
              key={card.id}
              className="bg-white p-5 shadow-sm flex flex-col h-full"
            >
              <h2 className="text-[20px] font-bold text-[#0F1111] leading-snug mb-3">
                {card.title}
              </h2>
              <Link
                to={card.ctaLink}
                className="flex-1 overflow-hidden bg-[#F7F8F8] rounded-[2px] min-h-[240px] group"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <Link
                to={card.ctaLink}
                className="mt-4 text-[13px] text-[#007185] hover:text-[#C7511F] hover:underline"
              >
                {card.ctaLabel}
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}
