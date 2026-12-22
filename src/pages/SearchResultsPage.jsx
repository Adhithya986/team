import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'

/**
 * Search & Catalog Page (Integration Stub)
 * Owner: Shiva (branch: feat/catalog-and-pdp)
 *
 * Reads ?q=, ?category=, ?deal=, and ?prime= passed from Karthik's Navbar
 * and Category Grid so navigation works immediately. Shiva should add the
 * full filter sidebar (Category, Price Range, Star Rating) and sorting UI here.
 */
export default function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const q = (searchParams.get('q') || '').trim()
  const category = searchParams.get('category') || ''
  const onlyDeals = searchParams.get('deal') === 'true'
  const onlyPrime = searchParams.get('prime') === 'true'

  const filtered = PRODUCTS.filter((item) => {
    if (category && item.category !== category) return false
    if (onlyDeals && !item.isDeal) return false
    if (onlyPrime && !item.isPrime) return false
    if (q) {
      const needle = q.toLowerCase()
      return (
        item.title.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle) ||
        item.brand.toLowerCase().includes(needle) ||
        item.description.toLowerCase().includes(needle)
      )
    }
    return true
  })

  return (
    <main className="max-w-[1500px] mx-auto px-4 py-6 min-h-[60vh]">
      <div className="bg-white border border-gray-200 rounded-[4px] px-5 py-3.5 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#0F1111]">
            Showing <span className="font-bold">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'result' : 'results'}
            {q && (
              <>
                {' '}
                for <span className="font-bold text-[#C7511F]">&ldquo;{q}&rdquo;</span>
              </>
            )}
            {category && (
              <>
                {' '}
                in <span className="font-bold">{category}</span>
              </>
            )}
            {onlyDeals && (
              <span className="ml-2 px-2 py-0.5 rounded-sm bg-[#CC0C39] text-white text-xs font-bold">
                Today&apos;s Deals
              </span>
            )}
            {onlyPrime && (
              <span className="ml-2 px-2 py-0.5 rounded-sm bg-[#00A8E1] text-white text-xs font-bold">
                Prime
              </span>
            )}
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-[#EAEDED] text-[#565959] border border-gray-300">
          Stub for Shiva — <code className="font-mono">feat/catalog-and-pdp</code>
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-[4px] p-10 text-center">
          <h1 className="text-lg font-bold text-[#0F1111]">
            No matching products found
          </h1>
          <p className="mt-1 text-sm text-[#565959]">
            Try another keyword or clear your filters.
          </p>
          <Link
            to="/search"
            className="inline-block mt-4 px-5 py-2 rounded-full bg-[#FFD814] hover:bg-[#F7CA00] text-sm font-semibold text-[#0F1111]"
          >
            View all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}
