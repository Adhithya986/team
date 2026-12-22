import { Link } from 'react-router-dom'
import { Globe } from 'lucide-react'
import BrandLogo from './BrandLogo'

const FOOTER_COLUMNS = [
  {
    heading: 'Get to Know Us',
    links: [
      { label: 'About Mini Amazon', to: '/' },
      { label: 'Careers', to: '/search' },
      { label: 'Press Releases', to: '/search?deal=true' },
      { label: 'Amazon Science', to: '/search?category=Electronics' },
    ],
  },
  {
    heading: 'Connect with Us',
    links: [
      { label: 'GitHub Squad Repo', to: '/' },
      { label: 'Karthik — Home & Nav', to: '/' },
      { label: 'Shiva — Catalog & PDP', to: '/search' },
      { label: 'Adhithya — Lead & Cart', to: '/cart' },
    ],
  },
  {
    heading: 'Shop Departments',
    links: [
      { label: 'Electronics', to: '/search?category=Electronics' },
      {
        label: 'Home & Kitchen',
        to: `/search?category=${encodeURIComponent('Home & Kitchen')}`,
      },
      { label: 'Fashion', to: '/search?category=Fashion' },
      { label: 'Books', to: '/search?category=Books' },
      {
        label: 'Sports & Outdoors',
        to: `/search?category=${encodeURIComponent('Sports & Outdoors')}`,
      },
    ],
  },
  {
    heading: 'Let Us Help You',
    links: [
      { label: 'Your Account', to: '/login' },
      { label: 'Your Cart', to: '/cart' },
      { label: 'Orders & Checkout', to: '/checkout' },
      { label: 'Prime Eligible Items', to: '/search?prime=true' },
      { label: "Today's Deals", to: '/search?deal=true' },
    ],
  },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="mt-10 text-white">
      {/* Back to top */}
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full py-3.5 bg-[#37475A] hover:bg-[#485769] text-[13px] font-medium text-white transition-colors cursor-pointer"
      >
        Back to top
      </button>

      {/* Main Directory */}
      <div className="bg-[#232F3E] border-b border-[#3A4553]">
        <div className="max-w-[1100px] mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[15px] font-bold text-white mb-3">
                {col.heading}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-[#DDDDDD] hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Logo & Region Strip */}
      <div className="bg-[#232F3E] py-6 px-4">
        <div className="max-w-[1000px] mx-auto flex flex-wrap items-center justify-center gap-6">
          <Link to="/" aria-label="Back to home">
            <BrandLogo size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#CCCCCC] border border-[#848688] rounded-[3px]">
              <Globe className="w-3.5 h-3.5" />
              English
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#CCCCCC] border border-[#848688] rounded-[3px]">
              <span
                className="inline-flex flex-col w-3.5 h-2.5 overflow-hidden rounded-[1px]"
                aria-hidden="true"
              >
                <span className="h-1/3 bg-[#FF9933]" />
                <span className="h-1/3 bg-white" />
                <span className="h-1/3 bg-[#138808]" />
              </span>
              India (INR ₹)
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#131921] py-6 px-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 text-[12px] text-[#DDDDDD]">
          <span>Conditions of Use</span>
          <span>Privacy Notice</span>
          <span>Collaborative GitHub Practice Build</span>
        </div>
        <p className="mt-2 text-[11px] text-[#999999]">
          Mini Amazon Frontend Clone — Built with React, Vite &amp; Tailwind CSS
          by Adhithya, Karthik &amp; Shiva. Not affiliated with Amazon.com, Inc.
        </p>
      </div>
    </footer>
  )
}
