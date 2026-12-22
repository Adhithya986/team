import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import { HERO_BANNERS, PRODUCTS, formatPrice } from '../data/products'

const SLIDE_DURATION_MS = 6000

const BANNER_CATEGORY_MAP = {
  'tech-fest': 'Electronics',
  'home-refresh': 'Home & Kitchen',
  'style-edit': 'Fashion',
  'book-club': 'Books',
}

const BANNER_SHORT_LABELS = {
  'tech-fest': 'Electronics',
  'home-refresh': 'Home & Kitchen',
  'style-edit': 'Fashion Edit',
  'book-club': 'Bestsellers',
}

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [manuallyPaused, setManuallyPaused] = useState(false)

  const paused = isPaused || manuallyPaused

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length)
    }, SLIDE_DURATION_MS)
    return () => clearInterval(timer)
  }, [paused, activeIndex])

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
    )
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length)
  }

  const banner = HERO_BANNERS[activeIndex]
  const activeCategory = BANNER_CATEGORY_MAP[banner.id] || 'Electronics'

  const spotlightProducts = useMemo(() => {
    const matches = PRODUCTS.filter((p) => p.category === activeCategory)
    return matches.length > 0 ? matches.slice(0, 3) : PRODUCTS.slice(0, 3)
  }, [activeCategory])

  const featured = spotlightProducts[0]
  const secondaryPicks = spotlightProducts.slice(1, 3)

  const discountPct =
    featured?.originalPrice && featured.originalPrice > featured.price
      ? Math.round(
          ((featured.originalPrice - featured.price) / featured.originalPrice) *
            100
        )
      : 0

  return (
    <section
      aria-label="Featured promotions"
      className="relative w-full overflow-hidden bg-[#131921]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background visual layer */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: banner.gradient }}
      >
        <img
          key={banner.id}
          src={banner.image}
          alt={banner.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45 sm:opacity-55 animate-hero-zoom"
        />
        {/* Horizontal scrim for crisp text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(13,18,26,0.94) 0%, rgba(19,25,33,0.78) 48%, rgba(19,25,33,0.38) 100%)',
          }}
        />
        {/* Subtle amber radial accent glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,153,0,0.65) 0%, rgba(255,153,0,0) 70%)',
          }}
        />
        {/* Bottom fade blending seamlessly into page canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36 lg:h-40"
          style={{
            background:
              'linear-gradient(to bottom, rgba(234,237,237,0) 0%, rgba(234,237,237,0.72) 60%, #EAEDED 100%)',
          }}
        />
      </div>

      {/* Foreground container */}
      <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-11 lg:pt-12 pb-16 sm:pb-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left column: editorial copy */}
          <div
            key={`copy-${banner.id}`}
            className="lg:col-span-7 text-white animate-hero-fade"
          >
            <div className="inline-flex flex-wrap items-center gap-2 mb-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FF9900] text-[#131921] shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#131921]" />
                {banner.badge}
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/12 text-white/90 backdrop-blur-sm border border-white/15">
                {banner.footnote}
              </span>
            </div>

            <h1 className="text-[28px] sm:text-[40px] lg:text-[46px] font-extrabold tracking-tight leading-[1.08] text-white max-w-2xl drop-shadow-sm">
              {banner.title}
            </h1>

            <p className="mt-3.5 text-[13.5px] sm:text-[15.5px] text-gray-200 leading-relaxed max-w-xl">
              {banner.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={banner.ctaLink}
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13.5px] font-bold shadow-md hover:shadow-lg transition-all"
              >
                {banner.ctaLabel}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/search?deal=true"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[13.5px] font-semibold border border-white/25 backdrop-blur-sm transition-colors"
              >
                View all deals
              </Link>
            </div>

            {/* Subtle value micro-pills */}
            <div className="mt-6 hidden sm:flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-gray-200/95">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#00A8E1]" />
                Free Prime next-day delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-[#FF9900]" />
                30-day easy returns
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                100% genuine brands
              </span>
            </div>
          </div>

          {/* Right column: shoppable spotlight card (desktop) */}
          {featured && (
            <div
              key={`spotlight-${banner.id}`}
              className="hidden lg:flex lg:col-span-5 flex-col items-end gap-3 animate-hero-fade"
            >
              <Link
                to={`/product/${featured.id}`}
                className="group w-full max-w-[390px] bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_18px_45px_rgba(0,0,0,0.34)] border border-white/40 text-[#0F1111] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">
                    Featured pick
                  </span>
                  {discountPct > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#CC0C39] text-white text-[11px] font-bold">
                      Save {discountPct}%
                    </span>
                  )}
                </div>

                <div className="flex gap-3.5 items-center">
                  <div className="w-[116px] h-[116px] shrink-0 rounded-xl bg-[#F4F6F6] overflow-hidden relative">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {featured.isPrime && (
                      <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#131921]/90 text-[9.5px] font-bold text-[#00A8E1]">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        prime
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[#565959] font-medium">
                      {featured.brand}
                    </p>
                    <h2 className="text-[13.5px] font-bold text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F] transition-colors mt-0.5">
                      {featured.title}
                    </h2>
                    <div className="mt-1.5 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#FFA41C] text-[#FFA41C]" />
                      <span className="text-[12px] font-semibold">
                        {featured.rating.toFixed(1)}
                      </span>
                      <span className="text-[11px] text-[#565959]">
                        ({featured.reviewCount.toLocaleString('en-IN')})
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="text-[18px] font-extrabold text-[#0F1111]">
                        {formatPrice(featured.price)}
                      </span>
                      {featured.originalPrice > featured.price && (
                        <span className="text-[11.5px] text-[#565959] line-through">
                          {formatPrice(featured.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>

              {/* Secondary quick preview chips */}
              {secondaryPicks.length > 0 && (
                <div className="w-full max-w-[390px] grid grid-cols-2 gap-2.5">
                  {secondaryPicks.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      className="group flex items-center gap-2.5 bg-[#131921]/75 hover:bg-[#131921]/92 backdrop-blur-md border border-white/15 rounded-xl p-2 text-white transition-colors"
                    >
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-white shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-white/90 truncate font-medium">
                          {item.brand}
                        </p>
                        <p className="text-[12.5px] font-bold text-[#FFD814]">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom slide controls & animated progress tabs */}
        <div className="mt-7 sm:mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {HERO_BANNERS.map((slide, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show banner ${idx + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative overflow-hidden rounded-full px-3 sm:px-3.5 py-1.5 text-[11.5px] font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                    isActive
                      ? 'bg-[#131921]/85 text-white border-white/30 shadow-sm'
                      : 'bg-white/10 hover:bg-white/20 text-white/80 border-white/15'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="tabular-nums opacity-70">0{idx + 1}</span>
                    <span className="hidden sm:inline">
                      {BANNER_SHORT_LABELS[slide.id] || slide.badge}
                    </span>
                  </span>
                  {isActive && (
                    <span
                      key={`progress-${activeIndex}`}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FF9900] animate-slide-progress"
                      style={{
                        animationPlayState: paused ? 'paused' : 'running',
                      }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setManuallyPaused((p) => !p)}
              aria-label={manuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-8 h-8 rounded-full bg-[#131921]/70 hover:bg-[#131921]/95 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {manuallyPaused ? (
                <Play className="w-3.5 h-3.5 ml-0.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous banner"
              className="w-8 h-8 rounded-full bg-[#131921]/70 hover:bg-[#131921]/95 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next banner"
              className="w-8 h-8 rounded-full bg-[#131921]/70 hover:bg-[#131921]/95 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
