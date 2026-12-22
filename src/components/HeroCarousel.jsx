import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HERO_BANNERS } from '../data/products'

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [isPaused])

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
    )
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length)
  }

  const banner = HERO_BANNERS[activeIndex]

  return (
    <section
      aria-label="Featured promotions"
      className="relative w-full overflow-hidden bg-[#131921]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[300px] sm:h-[380px] lg:h-[490px] w-full">
        {/* Background gradient & photo */}
        <div
          className="absolute inset-0 amazon-smile-mask transition-all duration-700"
          style={{ background: banner.gradient }}
        >
          <img
            key={banner.id}
            src={banner.image}
            alt={banner.title}
            className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity sm:opacity-65 sm:mix-blend-normal"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(19,25,33,0.92) 0%, rgba(19,25,33,0.68) 46%, rgba(19,25,33,0.18) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 sm:h-44"
            style={{
              background:
                'linear-gradient(to bottom, rgba(234,237,237,0) 0%, #EAEDED 100%)',
            }}
          />
        </div>

        {/* Slide Copy */}
        <div className="relative z-10 max-w-[1500px] mx-auto h-full px-12 sm:px-16 lg:px-20 flex items-start pt-8 sm:pt-14 lg:pt-16">
          <div className="max-w-lg text-white">
            <span className="inline-block px-2.5 py-0.5 mb-2.5 text-[11px] font-bold uppercase tracking-wider rounded-sm bg-[#FF9900] text-[#131921]">
              {banner.badge}
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight drop-shadow-sm">
              {banner.title}
            </h1>
            <p className="mt-2 text-xs sm:text-base text-gray-100 leading-relaxed max-w-md drop-shadow-sm">
              {banner.subtitle}
            </p>
            <div className="mt-4 sm:mt-5 flex items-center gap-3">
              <Link
                to={banner.ctaLink}
                className="inline-flex items-center px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                {banner.ctaLabel}
              </Link>
              <span className="hidden sm:inline text-xs text-gray-200">
                {banner.footnote}
              </span>
            </div>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous banner"
          className="absolute left-0 top-0 h-[55%] w-10 sm:w-14 z-20 flex items-center justify-center text-white/90 hover:text-white border-2 border-transparent focus:border-[#007185] focus:outline-none cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next banner"
          className="absolute right-0 top-0 h-[55%] w-10 sm:w-14 z-20 flex items-center justify-center text-white/90 hover:text-white border-2 border-transparent focus:border-[#007185] focus:outline-none cursor-pointer transition-colors"
        >
          <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute right-6 sm:right-12 top-4 z-20 flex items-center gap-2">
          {HERO_BANNERS.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show banner ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'w-6 bg-[#FF9900]'
                  : 'w-2 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
