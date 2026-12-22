import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  Truck,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import HeroCarousel from '../components/HeroCarousel'
import CategoryGrid from '../components/CategoryGrid'
import { CATEGORIES, PRODUCTS, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

function getDiscountPct(product) {
  if (!product?.originalPrice || product.originalPrice <= product.price) return 0
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )
}

function getClaimedPct(id) {
  return 48 + ((id * 17) % 41)
}

function getMidnightTimeLeft() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(23, 59, 59, 999)
  const diffSec = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000))
  return {
    h: String(Math.floor(diffSec / 3600)).padStart(2, '0'),
    m: String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0'),
    s: String(diffSec % 60).padStart(2, '0'),
  }
}

function useMidnightCountdown() {
  const [timeLeft, setTimeLeft] = useState(getMidnightTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getMidnightTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return timeLeft
}

const TRUST_HIGHLIGHTS = [
  {
    icon: Truck,
    title: 'Free Next-Day Delivery',
    subtitle: 'On Prime-eligible picks across India',
    accent: 'text-[#00A8E1] bg-[#00A8E1]/10',
  },
  {
    icon: ShieldCheck,
    title: '100% Authentic Brands',
    subtitle: 'Verified sellers & brand warranties',
    accent: 'text-emerald-600 bg-emerald-500/10',
  },
  {
    icon: RotateCcw,
    title: 'Easy 30-Day Returns',
    subtitle: 'Hassle-free doorstep pickups',
    accent: 'text-[#FF9900] bg-[#FF9900]/12',
  },
  {
    icon: Wallet,
    title: 'Secure Checkout & EMI',
    subtitle: 'UPI, cards & no-cost installments',
    accent: 'text-[#007185] bg-[#007185]/10',
  },
]

const BUDGET_TIERS = [
  {
    id: 'under-1k',
    label: 'Under ₹1,000',
    tagline: 'Everyday steals & gifts',
    min: 0,
    max: 999,
    accent: 'from-emerald-600 to-teal-700',
    chipBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: '1k-3k',
    label: '₹1,000 – ₹3,000',
    tagline: 'Smart daily upgrades',
    min: 1000,
    max: 3000,
    accent: 'from-[#007185] to-[#0E4F61]',
    chipBg: 'bg-cyan-50 text-[#007185] border-cyan-200',
  },
  {
    id: '3k-10k',
    label: '₹3,000 – ₹10,000',
    tagline: 'Top gear & appliances',
    min: 3001,
    max: 10000,
    accent: 'from-[#232F3E] to-[#37475A]',
    chipBg: 'bg-slate-100 text-[#232F3E] border-slate-200',
  },
  {
    id: 'above-10k',
    label: '₹10,000 & Above',
    tagline: 'Flagship tech & audio',
    min: 10001,
    max: Infinity,
    accent: 'from-[#131921] to-[#7C2D12]',
    chipBg: 'bg-amber-50 text-amber-800 border-amber-200',
  },
]

const COLLECTIONS = [
  {
    id: 'desk-setup',
    eyebrow: 'Curated Workspace',
    title: 'Build a Smarter Work & Study Desk',
    description:
      'Featherlight computing, tactile keys, focused lighting, and the mug that powers deep work.',
    ctaLabel: 'Explore Electronics',
    ctaLink: '/search?category=Electronics',
    productIds: [3, 4, 7, 8],
    cardBg: 'bg-gradient-to-br from-[#F3F6FA] via-white to-[#EDF2F7]',
    border: 'border-slate-200/80',
    badgeClass: 'bg-[#232F3E] text-white',
    linkClass: 'text-[#007185] hover:text-[#C7511F]',
  },
  {
    id: 'active-routine',
    eyebrow: 'Wellness & Motion',
    title: 'Refresh Your Active & Daily Routine',
    description:
      'Cushioned running shoes, grippy recovery gear, all-day hydration, and morning skincare favorites.',
    ctaLabel: 'Shop Sports & Outdoors',
    ctaLink: `/search?category=${encodeURIComponent('Sports & Outdoors')}`,
    productIds: [9, 15, 16, 17],
    cardBg: 'bg-gradient-to-br from-[#F0F9F6] via-white to-[#EAF6F2]',
    border: 'border-emerald-200/70',
    badgeClass: 'bg-emerald-700 text-white',
    linkClass: 'text-emerald-700 hover:text-emerald-900',
  },
]

function ProductTile({ product, onQuickAdd, isAdded, badge, rank }) {
  const discountPct = getDiscountPct(product)

  return (
    <article className="group bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_10px_rgba(15,17,17,0.04)] hover:shadow-[0_12px_28px_rgba(15,17,17,0.10)] hover:-translate-y-0.5 transition-all flex flex-col overflow-hidden h-full">
      <Link
        to={`/product/${product.id}`}
        className="flex-1 flex flex-col p-3.5 pb-2"
      >
        <div className="aspect-[4/3] w-full rounded-xl bg-[#F4F6F6] overflow-hidden relative mb-3">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {rank && (
            <span className="absolute top-2 left-2 inline-flex items-center px-2 py-0.5 rounded-full bg-[#131921] text-[#FFD814] text-[10.5px] font-extrabold shadow-sm">
              #{rank}
            </span>
          )}
          {!rank && discountPct > 0 && (
            <span className="absolute top-2 left-2 inline-flex items-center px-2 py-0.5 rounded-full bg-[#CC0C39] text-white text-[10.5px] font-bold shadow-sm">
              {discountPct}% off
            </span>
          )}
          {badge && (
            <span className="absolute top-2 right-2 inline-flex items-center px-2 py-0.5 rounded-full bg-white/95 text-[#0F1111] text-[10px] font-bold shadow-sm">
              {badge}
            </span>
          )}
          {product.isPrime && (
            <span className="absolute bottom-2 left-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#131921]/90 text-[10px] font-bold text-[#00A8E1]">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
              prime
            </span>
          )}
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#565959]">
          {product.brand}
        </p>

        <h3 className="mt-0.5 text-[13.5px] font-semibold text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F] transition-colors">
          {product.title}
        </h3>

        <div className="mt-2 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-[#FFA41C] text-[#FFA41C]" />
          <span className="text-[12px] font-bold text-[#0F1111]">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-[#007185]">
            ({product.reviewCount.toLocaleString('en-IN')})
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2 flex-wrap">
          <span className="text-[18px] font-extrabold text-[#0F1111]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[11.5px] text-[#565959] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </Link>

      <div className="px-3.5 pb-3.5 pt-1">
        <button
          type="button"
          onClick={(e) => onQuickAdd(e, product)}
          className={`w-full py-2 px-3 rounded-full text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            isAdded
              ? 'bg-[#067D62] text-white'
              : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] shadow-xs hover:shadow-sm'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default function HomePage() {
  const { user, addToCart } = useCart()
  const countdown = useMidnightCountdown()
  const bestsellerRef = useRef(null)
  const toastTimerRef = useRef(null)

  const [addedId, setAddedId] = useState(null)
  const [toastProduct, setToastProduct] = useState(null)
  const [activeDept, setActiveDept] = useState('All')
  const [activeBudgetId, setActiveBudgetId] = useState(BUDGET_TIERS[0].id)
  const [spotlightIndex, setSpotlightIndex] = useState(0)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const handleQuickAdd = (e, product) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    setAddedId(product.id)
    setToastProduct(product)

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToastProduct(null)
    }, 2800)

    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr))
    }, 1250)
  }

  const deals = useMemo(() => {
    return PRODUCTS.filter((p) => p.isDeal).sort(
      (a, b) => getDiscountPct(b) - getDiscountPct(a)
    )
  }, [])

  const spotlightDeal = deals[spotlightIndex % deals.length] || deals[0]
  const dealGridItems = useMemo(() => {
    return deals.filter((d) => d.id !== spotlightDeal?.id).slice(0, 6)
  }, [deals, spotlightDeal])

  const filteredByDept = useMemo(() => {
    if (activeDept === 'All') {
      return PRODUCTS.slice(0, 8)
    }
    return PRODUCTS.filter((p) => p.category === activeDept)
  }, [activeDept])

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.label === activeDept) || null,
    [activeDept]
  )

  const primePicks = useMemo(
    () => PRODUCTS.filter((p) => p.isPrime).slice(0, 4),
    []
  )

  const bestsellers = useMemo(() => {
    return [...PRODUCTS]
      .sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating
        return b.reviewCount - a.reviewCount
      })
      .slice(0, 10)
  }, [])

  const budgetData = useMemo(() => {
    return BUDGET_TIERS.map((tier) => {
      const items = PRODUCTS.filter(
        (p) => p.price >= tier.min && p.price <= tier.max
      )
      return { ...tier, items }
    })
  }, [])

  const activeBudget =
    budgetData.find((b) => b.id === activeBudgetId) || budgetData[0]

  const scrollBestsellers = (dir) => {
    if (!bestsellerRef.current) return
    bestsellerRef.current.scrollBy({
      left: dir * 560,
      behavior: 'smooth',
    })
  }

  return (
    <main className="pb-10">
      {/* 1. Editorial Hero Showcase */}
      <HeroCarousel />

      {/* 2. Floating Category Bento Grid */}
      <CategoryGrid />

      {/* 3. Quick Department Story Strip & Trust Highlights */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-6 space-y-4">
        {/* Scrollable Quick Category Chips */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          <Link
            to="/search?deal=true"
            className="shrink-0 group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white border border-[#CC0C39]/25 hover:border-[#CC0C39]/60 shadow-xs hover:shadow-sm transition-all"
          >
            <span className="w-9 h-9 rounded-full bg-[#CC0C39] text-white flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 fill-white" />
            </span>
            <span className="text-[13px] font-bold text-[#CC0C39] whitespace-nowrap">
              Today&apos;s Deals
            </span>
          </Link>

          <Link
            to="/search?prime=true"
            className="shrink-0 group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#131921] text-white border border-[#131921] hover:bg-[#232F3E] shadow-xs hover:shadow-sm transition-all"
          >
            <span className="w-9 h-9 rounded-full bg-[#00A8E1]/20 text-[#00A8E1] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 stroke-[3]" />
            </span>
            <span className="text-[13px] font-bold whitespace-nowrap">
              <span className="text-[#00A8E1]">prime</span> Picks
            </span>
          </Link>

          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/search?category=${encodeURIComponent(cat.label)}`}
              className="shrink-0 group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white border border-black/[0.08] hover:border-[#007185]/45 shadow-xs hover:shadow-sm transition-all"
            >
              <span className="w-9 h-9 rounded-full overflow-hidden bg-[#F4F6F6] shrink-0 ring-1 ring-black/[0.05]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </span>
              <span className="text-[13px] font-semibold text-[#0F1111] group-hover:text-[#007185] whitespace-nowrap transition-colors">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Trust Highlights Bar */}
        <div className="rounded-2xl bg-white border border-black/[0.06] shadow-[0_2px_12px_rgba(15,17,17,0.04)] px-4 py-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#0F1111] leading-tight">
                      {item.title}
                    </p>
                    <p className="text-[11.5px] text-[#565959] mt-0.5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Today's Lightning Deals Split Showcase */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-7">
        <div className="rounded-3xl bg-white border border-[#CC0C39]/15 shadow-[0_6px_28px_rgba(15,17,17,0.06)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#CC0C39] text-white text-[11px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Live Deals
              </span>
              <h2 className="text-[21px] sm:text-[24px] font-extrabold text-[#0F1111] tracking-tight">
                Today&apos;s Lightning Deals
              </h2>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4F6] border border-[#CC0C39]/20 text-[12px] font-semibold text-[#CC0C39]"
                aria-label={`Deals reset in ${countdown.h} hours ${countdown.m} minutes ${countdown.s} seconds`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Ends in</span>
                <span className="font-mono font-bold tabular-nums">
                  {countdown.h}:{countdown.m}:{countdown.s}
                </span>
              </div>
            </div>

            <Link
              to="/search?deal=true"
              className="group inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#007185] hover:text-[#C7511F]"
            >
              See all {deals.length} deals
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Spotlight Deal Card */}
            {spotlightDeal && (
              <div className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-[#FFF5F5] via-white to-white border border-[#CC0C39]/20 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#CC0C39] uppercase tracking-wide">
                      <Flame className="w-4 h-4 fill-[#CC0C39]" />
                      Deal of the Hour
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setSpotlightIndex(
                            (prev) => (prev - 1 + deals.length) % deals.length
                          )
                        }
                        aria-label="Previous spotlight deal"
                        className="w-7 h-7 rounded-full border border-[#CC0C39]/25 bg-white hover:bg-[#FFF0F2] text-[#CC0C39] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSpotlightIndex((prev) => (prev + 1) % deals.length)
                        }
                        aria-label="Next spotlight deal"
                        className="w-7 h-7 rounded-full border border-[#CC0C39]/25 bg-white hover:bg-[#FFF0F2] text-[#CC0C39] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <Link
                    to={`/product/${spotlightDeal.id}`}
                    className="group block"
                  >
                    <div className="aspect-[4/3] w-full rounded-xl bg-[#F7F8F8] overflow-hidden relative shadow-xs">
                      <img
                        src={spotlightDeal.image}
                        alt={spotlightDeal.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#CC0C39] text-white text-[12px] font-extrabold shadow-sm">
                        {getDiscountPct(spotlightDeal)}% OFF
                      </span>
                      {spotlightDeal.isPrime && (
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-[#131921]/90 text-[10.5px] font-bold text-[#00A8E1]">
                          <Check className="w-3 h-3 stroke-[3]" />
                          prime
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-wider text-[#565959]">
                      {spotlightDeal.brand} · {spotlightDeal.category}
                    </p>
                    <h3 className="mt-1 text-[17px] font-bold text-[#0F1111] leading-snug group-hover:text-[#C7511F] transition-colors line-clamp-2">
                      {spotlightDeal.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5">
                        <Star className="w-4 h-4 fill-[#FFA41C] text-[#FFA41C]" />
                        <span className="text-[13px] font-bold text-[#0F1111]">
                          {spotlightDeal.rating.toFixed(1)}
                        </span>
                      </div>
                      <span className="text-[12px] text-[#007185]">
                        {spotlightDeal.reviewCount.toLocaleString('en-IN')}{' '}
                        ratings
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-[26px] font-extrabold text-[#0F1111] leading-none">
                        {formatPrice(spotlightDeal.price)}
                      </span>
                      {spotlightDeal.originalPrice > spotlightDeal.price && (
                        <span className="text-[13px] text-[#565959] line-through">
                          {formatPrice(spotlightDeal.originalPrice)}
                        </span>
                      )}
                      {spotlightDeal.originalPrice > spotlightDeal.price && (
                        <span className="text-[12px] font-bold text-[#067D62]">
                          Save{' '}
                          {formatPrice(
                            spotlightDeal.originalPrice - spotlightDeal.price
                          )}
                        </span>
                      )}
                    </div>
                  </Link>
                </div>

                <div className="mt-4 space-y-3">
                  {/* Claimed progress */}
                  <div>
                    <div className="flex items-center justify-between text-[11.5px] mb-1">
                      <span className="font-semibold text-[#CC0C39]">
                        {getClaimedPct(spotlightDeal.id)}% claimed
                      </span>
                      <span className="text-[#565959]">
                        Only {spotlightDeal.stockCount} left
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#FFE4E8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#CC0C39] to-[#FF6B4A] transition-all duration-500"
                        style={{ width: `${getClaimedPct(spotlightDeal.id)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, spotlightDeal)}
                      className={`flex-1 py-2.5 px-4 rounded-full text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        addedId === spotlightDeal.id
                          ? 'bg-[#067D62] text-white'
                          : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] shadow-xs'
                      }`}
                    >
                      {addedId === spotlightDeal.id ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          Added!
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Add to Cart
                        </>
                      )}
                    </button>
                    <Link
                      to={`/product/${spotlightDeal.id}`}
                      className="py-2.5 px-4 rounded-full border border-gray-300 hover:bg-gray-50 text-[13px] font-semibold text-[#0F1111] transition-colors whitespace-nowrap"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Right 2×3 Deal Cards Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {dealGridItems.map((product) => {
                const discountPct = getDiscountPct(product)
                const claimed = getClaimedPct(product.id)
                const isAdded = addedId === product.id

                return (
                  <article
                    key={product.id}
                    className="group rounded-2xl bg-[#FAFAFA] hover:bg-white border border-gray-200/80 hover:border-[#CC0C39]/30 hover:shadow-[0_10px_24px_rgba(15,17,17,0.08)] p-3 flex flex-col justify-between transition-all"
                  >
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="aspect-[4/3] w-full rounded-xl bg-white overflow-hidden relative mb-2.5">
                        <img
                          src={product.image}
                          alt={product.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {discountPct > 0 && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#CC0C39] text-white text-[10.5px] font-bold">
                            {discountPct}% off
                          </span>
                        )}
                      </div>

                      <h3 className="text-[13px] font-semibold text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F]">
                        {product.title}
                      </h3>

                      <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-[16.5px] font-extrabold text-[#0F1111]">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-[11px] text-[#565959] line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      <div className="mt-2">
                        <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#CC0C39]"
                            style={{ width: `${claimed}%` }}
                          />
                        </div>
                        <p className="mt-1 text-[10.5px] text-[#565959]">
                          <span className="font-semibold text-[#CC0C39]">
                            {claimed}% claimed
                          </span>{' '}
                          · {product.rating.toFixed(1)}★
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, product)}
                      className={`mt-2.5 w-full py-1.5 px-3 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#067D62] text-white'
                          : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]'
                      }`}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore by Department — Interactive Tabbed Showcase */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#007185]">
              Handpicked Catalog
            </p>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F1111] tracking-tight leading-tight">
              Explore by Department
            </h2>
          </div>

          <Link
            to={
              activeDept === 'All'
                ? '/search'
                : `/search?category=${encodeURIComponent(activeDept)}`
            }
            className="group inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#007185] hover:text-[#C7511F]"
          >
            {activeDept === 'All'
              ? 'View full catalog'
              : `See all in ${activeDept}`}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-4"
          role="tablist"
          aria-label="Filter products by department"
        >
          {['All', ...CATEGORIES.map((c) => c.label)].map((dept) => {
            const isActive = activeDept === dept
            const shortName =
              CATEGORIES.find((c) => c.label === dept)?.shortLabel || dept
            return (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDept(dept)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#131921] text-white border-[#131921] shadow-sm'
                    : 'bg-white text-[#0F1111] border-black/[0.08] hover:border-[#007185]/50 hover:text-[#007185]'
                }`}
              >
                {shortName}
              </button>
            )
          })}
        </div>

        {/* Responsive Product Grid */}
        <div
          key={activeDept}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-hero-fade"
        >
          {filteredByDept.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              onQuickAdd={handleQuickAdd}
              isAdded={addedId === product.id}
            />
          ))}

          {/* Fill remaining row nicely when a category has only 2 items */}
          {activeCategoryMeta && filteredByDept.length === 2 && (
            <Link
              to={`/search?category=${encodeURIComponent(activeCategoryMeta.label)}`}
              className="group sm:col-span-2 rounded-2xl overflow-hidden relative min-h-[260px] flex flex-col justify-end p-6 sm:p-8 text-white shadow-[0_6px_24px_rgba(15,17,17,0.08)]"
            >
              <img
                src={activeCategoryMeta.image}
                alt={activeCategoryMeta.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131921]/92 via-[#131921]/55 to-[#131921]/20" />
              <div className="relative z-10 max-w-md">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FF9900] text-[#131921] text-[11px] font-bold uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-3 h-3" />
                  Department Spotlight
                </span>
                <h3 className="text-2xl font-extrabold leading-tight">
                  Discover more in {activeCategoryMeta.label}
                </h3>
                <p className="text-sm text-gray-200 mt-1.5">
                  Browse Prime-eligible favorites, top customer ratings, and
                  fresh seasonal releases.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FFD814] group-hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-bold transition-colors">
                  Shop {activeCategoryMeta.shortLabel}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* 6. Mid-page Editorial Prime Spotlight */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-9">
        <div
          className="rounded-3xl overflow-hidden px-6 sm:px-10 py-7 sm:py-9 text-white shadow-[0_10px_34px_rgba(19,25,33,0.16)] relative"
          style={{
            background:
              'linear-gradient(108deg, #0D141C 0%, #1C2B3A 48%, #006B80 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #00A8E1 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E1]/15 border border-[#00A8E1]/40 text-[12px] font-bold text-[#00A8E1]">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>prime delivery</span>
              </div>

              <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-tight tracking-tight">
                Get what you love, delivered by tomorrow.
              </h2>

              <p className="text-[13.5px] sm:text-[15px] text-gray-200 max-w-lg leading-relaxed">
                Shop top-rated electronics, kitchen essentials, books, and daily
                favorites with free fast delivery and priority deal access.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-gray-100">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#00A8E1]" />
                  Free next-day shipping
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-[#FF9900]" />
                  Exclusive Prime savings
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-400" />
                  Verified top ratings
                </span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/search?prime=true"
                  className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13.5px] font-bold transition-all shadow-md"
                >
                  Shop Prime Picks
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <span className="text-[12px] text-gray-300">
                  {PRODUCTS.filter((p) => p.isPrime).length} Prime-eligible items
                  ready now
                </span>
              </div>
            </div>

            {/* Right 2×2 Prime Mini Showcase */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {primePicks.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group flex items-center gap-3 rounded-2xl bg-white/10 hover:bg-white/18 backdrop-blur-sm border border-white/15 p-2.5 transition-all"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-white shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#00A8E1]">
                      {item.brand}
                    </p>
                    <p className="text-[12.5px] font-semibold text-white line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-[13.5px] font-bold text-[#FFD814] mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Curated Lifestyle Collections (2-column bento) */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-9">
        <div className="mb-4">
          <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#007185]">
            Editorial Picks
          </p>
          <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F1111] tracking-tight">
            Curated Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {COLLECTIONS.map((col) => {
            const colProducts = col.productIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter(Boolean)

            return (
              <div
                key={col.id}
                className={`rounded-3xl border ${col.border} ${col.cardBg} p-5 sm:p-6 shadow-[0_4px_20px_rgba(15,17,17,0.05)] flex flex-col justify-between`}
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider ${col.badgeClass}`}
                  >
                    {col.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[22px] font-extrabold text-[#0F1111] leading-tight">
                    {col.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#565959] leading-relaxed max-w-lg">
                    {col.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {colProducts.map((item) => {
                      const isAdded = addedId === item.id
                      return (
                        <div
                          key={item.id}
                          className="group flex items-center gap-3 rounded-2xl bg-white border border-black/[0.06] p-2.5 shadow-xs hover:shadow-md transition-all"
                        >
                          <Link
                            to={`/product/${item.id}`}
                            className="w-16 h-16 rounded-xl overflow-hidden bg-[#F4F6F6] shrink-0"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/product/${item.id}`}
                              className="text-[12.5px] font-semibold text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F]"
                            >
                              {item.title}
                            </Link>
                            <p className="text-[13.5px] font-extrabold text-[#0F1111] mt-0.5">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => handleQuickAdd(e, item)}
                            aria-label={`Add ${item.title} to cart`}
                            className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                              isAdded
                                ? 'bg-[#067D62] text-white'
                                : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]'
                            }`}
                          >
                            {isAdded ? (
                              <Check className="w-4 h-4 stroke-[3]" />
                            ) : (
                              <Plus className="w-4 h-4 stroke-[2.5]" />
                            )}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <Link
                  to={col.ctaLink}
                  className={`group mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold ${col.linkClass}`}
                >
                  {col.ctaLabel}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* 8. Top-Rated Bestsellers Horizontal Shelf */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-9">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#C7511F]">
              Customer Favorites
            </p>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F1111] tracking-tight">
              Top-Rated Bestsellers
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/search"
              className="hidden sm:inline-flex items-center gap-1 mr-2 text-[13.5px] font-semibold text-[#007185] hover:text-[#C7511F]"
            >
              See all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => scrollBestsellers(-1)}
              aria-label="Scroll bestsellers left"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.1] hover:border-[#007185] text-[#0F1111] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBestsellers(1)}
              aria-label="Scroll bestsellers right"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.1] hover:border-[#007185] text-[#0F1111] flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={bestsellerRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x"
        >
          {bestsellers.map((product, idx) => (
            <div
              key={product.id}
              className="w-[240px] sm:w-[260px] shrink-0 snap-start"
            >
              <ProductTile
                product={product}
                onQuickAdd={handleQuickAdd}
                isAdded={addedId === product.id}
                rank={idx + 1}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 9. Interactive Shop by Budget Finder */}
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-9">
        <div className="rounded-3xl bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.05)] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#007185]">
                Smart Discovery
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F1111] tracking-tight">
                Shop by Budget
              </h2>
            </div>
            <Link
              to="/search"
              className="group inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#007185] hover:text-[#C7511F]"
            >
              Browse full catalog
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {budgetData.map((tier) => {
              const isSelected = tier.id === activeBudget.id
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveBudgetId(tier.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? `bg-gradient-to-br ${tier.accent} text-white border-transparent shadow-md`
                      : 'bg-[#F8F9FA] hover:bg-white text-[#0F1111] border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[16px] font-extrabold leading-tight">
                        {tier.label}
                      </p>
                      <p
                        className={`text-[12px] mt-0.5 ${
                          isSelected ? 'text-white/85' : 'text-[#565959]'
                        }`}
                      >
                        {tier.tagline}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 border ${
                        isSelected
                          ? 'bg-white/20 text-white border-white/25'
                          : tier.chipBg
                      }`}
                    >
                      {tier.items.length}
                    </span>
                  </div>

                  <div className="flex items-center -space-x-2">
                    {tier.items.slice(0, 4).map((p) => (
                      <span
                        key={p.id}
                        className={`w-9 h-9 rounded-full overflow-hidden bg-white ring-2 ${
                          isSelected ? 'ring-white/70' : 'ring-white'
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          <div
            key={activeBudget.id}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-hero-fade"
          >
            {activeBudget.items.slice(0, 4).map((product) => (
              <ProductTile
                key={product.id}
                product={product}
                onQuickAdd={handleQuickAdd}
                isAdded={addedId === product.id}
              />
            ))}

            {activeBudget.items.length === 2 && (
              <div className="sm:col-span-2 rounded-2xl bg-gradient-to-br from-[#131921] via-[#232F3E] to-[#7C2D12] p-6 sm:p-8 text-white flex flex-col justify-between shadow-sm">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9900] text-[#131921] text-[11px] font-bold uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" />
                    Flagship Upgrades
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold leading-tight max-w-sm">
                    Go big with no-cost EMI &amp; Prime protection
                  </h3>
                  <p className="mt-2 text-sm text-gray-200 max-w-md leading-relaxed">
                    Split premium electronics into easy monthly installments
                    with verified brand warranty and free doorstep delivery.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/search?category=Electronics"
                    className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] font-bold transition-colors"
                  >
                    Shop Electronics
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/search?prime=true"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white text-[13px] font-semibold border border-white/20 transition-colors"
                  >
                    Explore Prime
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 10. Bottom Sign-In Callout */}
      {!user && (
        <section className="max-w-[1500px] mx-auto px-3 sm:px-5 mt-9">
          <div className="rounded-3xl bg-white border border-black/[0.06] shadow-[0_4px_20px_rgba(15,17,17,0.05)] overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-[#131921] via-[#FF9900] to-[#00A8E1]" />
            <div className="py-10 px-6 text-center max-w-xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAEDED] text-[#232F3E] text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#FF9900]" />
                Personalized Shopping
              </span>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F1111] tracking-tight">
                See personalized recommendations
              </h2>
              <p className="mt-2 text-[13.5px] text-[#565959]">
                Sign in to save your cart, track deliveries, and get curated
                deals tailored to what you love.
              </p>
              <div className="mt-5 flex flex-col items-center gap-2.5">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-12 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[14px] font-bold shadow-xs hover:shadow-sm transition-all"
                >
                  Sign in securely
                </Link>
                <p className="text-[12px] text-[#565959]">
                  New customer?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-[#007185] hover:text-[#C7511F] hover:underline"
                  >
                    Start here.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lightweight Add-to-Cart Toast */}
      {toastProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 sm:right-6 z-50 max-w-[340px] w-[calc(100vw-2rem)] rounded-2xl bg-[#131921] text-white border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.35)] p-3 flex items-center gap-3 animate-toast-in"
        >
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0">
            <img
              src={toastProduct.image}
              alt={toastProduct.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11.5px] font-bold text-emerald-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              Added to Cart
            </p>
            <p className="text-[12px] text-gray-200 truncate">
              {toastProduct.title}
            </p>
          </div>
          <Link
            to="/cart"
            onClick={() => setToastProduct(null)}
            className="px-3 py-1.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[11.5px] font-bold whitespace-nowrap shrink-0 transition-colors"
          >
            View Cart
          </Link>
          <button
            type="button"
            onClick={() => setToastProduct(null)}
            aria-label="Dismiss notification"
            className="text-gray-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </main>
  )
}
