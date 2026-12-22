import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import BrandLogo from './BrandLogo'
import { CATEGORIES } from '../data/products'
import { useCart } from '../context/CartContext'

const PRESET_LOCATIONS = [
  { city: 'Hyderabad', pincode: '500081' },
  { city: 'Bengaluru', pincode: '560001' },
  { city: 'Mumbai', pincode: '400001' },
  { city: 'New Delhi', pincode: '110001' },
  { city: 'Chennai', pincode: '600001' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { cartCount, user, logout } = useCart()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  )
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isLocationOpen, setIsLocationOpen] = useState(false)
  const [location, setLocation] = useState(PRESET_LOCATIONS[0])
  const [pincodeInput, setPincodeInput] = useState('')
  const [pincodeError, setPincodeError] = useState('')

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
    setSelectedCategory(searchParams.get('category') || 'All')
  }, [searchParams])

  useEffect(() => {
    if (!isDrawerOpen && !isLocationOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false)
        setIsLocationOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawerOpen, isLocationOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    const trimmed = query.trim()
    if (trimmed) params.set('q', trimmed)
    if (selectedCategory && selectedCategory !== 'All') {
      params.set('category', selectedCategory)
    }
    const qs = params.toString()
    navigate(qs ? `/search?${qs}` : '/search')
  }

  const handleApplyPincode = (e) => {
    e.preventDefault()
    const cleaned = pincodeInput.trim()
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeError('Please enter a valid 6-digit Indian pincode.')
      return
    }
    setLocation({ city: 'India', pincode: cleaned })
    setPincodeInput('')
    setPincodeError('')
    setIsLocationOpen(false)
  }

  const displayName = user?.name ? user.name.split(' ')[0] : null

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#131921] text-white shadow-sm">
        {/* Top Main Bar */}
        <div className="max-w-[1500px] mx-auto px-2 sm:px-3 h-[60px] flex items-center gap-1 sm:gap-2">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="md:hidden nav-border p-1.5 text-white shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="nav-border px-2 py-1.5 shrink-0 flex items-center"
            aria-label="Mini Amazon Home"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Delivery Location (Desktop) */}
          <button
            type="button"
            onClick={() => setIsLocationOpen(true)}
            className="hidden lg:flex nav-border px-2 py-1.5 items-center gap-1 text-left shrink-0 cursor-pointer"
          >
            <MapPin className="w-[18px] h-[18px] text-white mt-2 shrink-0" />
            <div className="leading-tight">
              <div className="text-[11px] text-[#CCCCCC]">
                Delivering to {location.city} {location.pincode}
              </div>
              <div className="text-[13px] font-bold text-white">
                Update location
              </div>
            </div>
          </button>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 min-w-[260px] h-[40px] rounded-[4px] overflow-hidden focus-within:ring-2 focus-within:ring-[#FF9900] mx-1"
            role="search"
          >
            <label htmlFor="desktop-search-category" className="sr-only">
              Category
            </label>
            <div className="relative bg-[#E6E6E6] hover:bg-[#D4D4D4] text-[#555555] border-r border-[#CDCDCD] shrink-0 transition-colors">
              <select
                id="desktop-search-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-full pl-2.5 pr-6 text-xs bg-transparent appearance-none cursor-pointer focus:outline-none text-[#0F1111]"
              >
                <option value="All">All</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.label}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#555555]" />
            </div>

            <label htmlFor="desktop-search-input" className="sr-only">
              Search Amazon.in
            </label>
            <input
              id="desktop-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Amazon.in"
              className="flex-1 bg-white px-3 text-[14px] text-[#0F1111] placeholder:text-[#666666] focus:outline-none min-w-0"
            />

            <button
              type="submit"
              aria-label="Search"
              className="w-[45px] bg-[#FEBD69] hover:bg-[#F3A847] text-[#131921] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
            </button>
          </form>

          {/* Right Spacer on Mobile */}
          <div className="flex-1 md:hidden" />

          {/* Language Switcher (XL) */}
          <div className="hidden xl:flex nav-border px-2 py-2.5 items-center gap-1 text-xs font-bold shrink-0">
            <span
              className="inline-flex flex-col w-4 h-3 overflow-hidden rounded-[1px] border border-white/20"
              aria-hidden="true"
            >
              <span className="h-1/3 bg-[#FF9933]" />
              <span className="h-1/3 bg-white flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-[#000080]" />
              </span>
              <span className="h-1/3 bg-[#138808]" />
            </span>
            <span>EN</span>
            <ChevronDown className="w-3 h-3 text-[#CCCCCC]" />
          </div>

          {/* Account & Lists */}
          <Link
            to="/login"
            className="nav-border px-2 py-1 leading-tight shrink-0"
          >
            <div className="text-[11px] text-white/90 truncate max-w-[110px]">
              Hello, {displayName || 'sign in'}
            </div>
            <div className="text-[13px] font-bold flex items-center gap-0.5 whitespace-nowrap">
              <span className="hidden sm:inline">Account &amp; Lists</span>
              <span className="sm:hidden">Account</span>
              <ChevronDown className="w-3 h-3 text-[#CCCCCC] hidden sm:inline" />
            </div>
          </Link>

          {/* Returns & Orders */}
          <Link
            to="/checkout"
            className="hidden sm:block nav-border px-2 py-1 leading-tight shrink-0"
          >
            <div className="text-[11px] text-white/90">Returns</div>
            <div className="text-[13px] font-bold whitespace-nowrap">
              &amp; Orders
            </div>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="nav-border px-2 py-1.5 flex items-end gap-0.5 shrink-0"
            aria-label={`Cart with ${cartCount} items`}
          >
            <div className="relative">
              <ShoppingCart className="w-8 h-7 text-white stroke-[1.75]" />
              <span
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 min-w-[18px] px-1 text-center text-[13px] font-bold leading-none text-[#FF9900] bg-[#131921] rounded-full"
                data-testid="cart-badge"
              >
                {cartCount}
              </span>
            </div>
            <span className="hidden sm:inline text-[13px] font-bold mb-0.5">
              Cart
            </span>
          </Link>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-2.5 pb-2.5">
          <form
            onSubmit={handleSearch}
            className="flex h-[40px] rounded-[6px] overflow-hidden focus-within:ring-2 focus-within:ring-[#FF9900]"
            role="search"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Amazon.in"
              aria-label="Search Amazon.in"
              className="flex-1 bg-white px-3 text-sm text-[#0F1111] placeholder:text-[#666666] focus:outline-none min-w-0"
            />
            <button
              type="submit"
              aria-label="Search"
              className="w-[46px] bg-[#FEBD69] hover:bg-[#F3A847] text-[#131921] flex items-center justify-center shrink-0"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
            </button>
          </form>
        </div>

        {/* Sub-Nav Bar */}
        <nav
          aria-label="Departments and quick links"
          className="bg-[#232F3E] text-white"
        >
          <div className="max-w-[1500px] mx-auto px-2 sm:px-3 h-[39px] flex items-center gap-1 overflow-x-auto no-scrollbar text-[13px]">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="nav-border px-2 py-1 flex items-center gap-1 font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>All</span>
            </button>

            <Link
              to="/search?deal=true"
              className="nav-border px-2 py-1 whitespace-nowrap shrink-0"
            >
              Today&apos;s Deals
            </Link>
            <Link
              to="/search?prime=true"
              className="nav-border px-2 py-1 whitespace-nowrap shrink-0"
            >
              Prime
            </Link>

            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/search?category=${encodeURIComponent(cat.label)}`}
                className="nav-border px-2 py-1 whitespace-nowrap shrink-0"
              >
                {cat.shortLabel}
              </Link>
            ))}

            <Link
              to="/search"
              className="nav-border px-2 py-1 whitespace-nowrap shrink-0"
            >
              All Products
            </Link>

            <div className="flex-1 hidden lg:block" />

            <Link
              to="/search?deal=true"
              className="hidden lg:flex nav-border px-2.5 py-1 items-center gap-1.5 text-[12px] font-bold text-[#FEBD69] whitespace-nowrap shrink-0"
            >
              <span>Festival Deals</span>
              <span className="text-white/60">•</span>
              <span className="text-white font-normal">Up to 45% off</span>
            </Link>
          </div>
        </nav>

        {/* Mobile Location Strip */}
        <button
          type="button"
          onClick={() => setIsLocationOpen(true)}
          className="lg:hidden w-full bg-[#37475A] text-white text-xs px-3 py-2 flex items-center gap-1.5 text-left"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            Deliver to {location.city} {location.pincode}
          </span>
          <ChevronDown className="w-3 h-3 ml-auto shrink-0 opacity-80" />
        </button>
      </header>

      {/* Slide-out Department Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Shop by category"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[300px] sm:w-[340px] max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="bg-[#232F3E] text-white px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white text-[#232F3E] flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <Link
                to="/login"
                onClick={() => setIsDrawerOpen(false)}
                className="text-[18px] font-bold hover:underline"
              >
                Hello, {displayName || 'Sign in'}
              </Link>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close menu"
                className="ml-auto p-1 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-3 border-b border-gray-200">
              <h3 className="px-6 py-2 text-[15px] font-bold text-[#0F1111]">
                Trending
              </h3>
              <Link
                to="/search?deal=true"
                onClick={() => setIsDrawerOpen(false)}
                className="flex items-center justify-between px-6 py-2.5 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
              >
                <span>Today&apos;s Deals</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </Link>
              <Link
                to="/search?prime=true"
                onClick={() => setIsDrawerOpen(false)}
                className="flex items-center justify-between px-6 py-2.5 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
              >
                <span>Prime Eligible</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </Link>
            </div>

            <div className="py-3 border-b border-gray-200">
              <h3 className="px-6 py-2 text-[15px] font-bold text-[#0F1111]">
                Shop by Department
              </h3>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/search?category=${encodeURIComponent(cat.label)}`}
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex items-center justify-between px-6 py-2.5 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
                >
                  <span>{cat.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                </Link>
              ))}
            </div>

            <div className="py-3">
              <h3 className="px-6 py-2 text-[15px] font-bold text-[#0F1111]">
                Your Account
              </h3>
              <Link
                to="/cart"
                onClick={() => setIsDrawerOpen(false)}
                className="flex items-center justify-between px-6 py-2.5 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
              >
                <span>Shopping Cart ({cartCount})</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsDrawerOpen(false)}
                className="flex items-center justify-between px-6 py-2.5 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
              >
                <span>Orders &amp; Checkout</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setIsDrawerOpen(false)
                  }}
                  className="w-full text-left px-6 py-2.5 text-sm text-[#CC0C39] hover:bg-[#EAEDED] cursor-pointer"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex items-center justify-between px-6 py-2.5 text-sm text-[#007185] hover:bg-[#EAEDED]"
                >
                  <span>Sign in</span>
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Location Picker Modal */}
      {isLocationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Choose your delivery location"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setIsLocationOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[390px] rounded-lg overflow-hidden bg-white shadow-2xl border border-gray-200">
            <div className="bg-[#F0F2F2] px-5 py-3.5 flex items-center justify-between border-b border-gray-200">
              <h2 className="text-[15px] font-bold text-[#0F1111]">
                Choose your location
              </h2>
              <button
                type="button"
                onClick={() => setIsLocationOpen(false)}
                aria-label="Close location modal"
                className="text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-[#565959]">
                Select a delivery city or enter an Indian pincode to see
                delivery speeds and offers.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {PRESET_LOCATIONS.map((loc) => {
                  const isActive =
                    location.city === loc.city &&
                    location.pincode === loc.pincode
                  return (
                    <button
                      key={loc.pincode}
                      type="button"
                      onClick={() => {
                        setLocation(loc)
                        setPincodeError('')
                        setIsLocationOpen(false)
                      }}
                      className={`text-left px-3 py-2 rounded-md border text-sm flex items-center justify-between cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#007185] bg-[#EDFDFF] font-semibold text-[#007185]'
                          : 'border-gray-200 hover:bg-gray-50 text-[#0F1111]'
                      }`}
                    >
                      <span>{loc.city}</span>
                      <span className="text-xs text-[#565959]">
                        {loc.pincode}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="relative flex items-center text-xs text-[#565959]">
                <div className="flex-1 border-t border-gray-200" />
                <span className="px-2">or enter an Indian pincode</span>
                <div className="flex-1 border-t border-gray-200" />
              </div>

              <form onSubmit={handleApplyPincode} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincodeInput}
                  onChange={(e) => {
                    setPincodeInput(e.target.value.replace(/\D/g, ''))
                    setPincodeError('')
                  }}
                  placeholder="e.g. 500081"
                  className="flex-1 border border-gray-400 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007185]"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-white border border-gray-300 hover:bg-gray-50 text-sm font-medium cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {pincodeError && (
                <p className="text-xs text-[#CC0C39]">{pincodeError}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
