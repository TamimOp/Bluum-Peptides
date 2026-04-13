import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import useUIStore from '../../store/uiStore'
import { searchProducts } from '../../api/products'
import { debounce } from '../../lib/utils'
import { formatPrice } from '../../lib/utils'

const SearchModal = () => {
  const { isSearchOpen, closeSearch } = useUIStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
    if (!isSearchOpen) {
      setQuery('')
      setResults([])
    }
  }, [isSearchOpen])

  useEffect(() => {
    if (query.length > 1) {
      const debouncedSearch = debounce(() => {
        const found = searchProducts(query)
        setResults(found)
      }, 200)
      debouncedSearch()
    } else {
      setResults([])
    }
  }, [query])

  const handleProductClick = (handle) => {
    closeSearch()
    navigate(`/products/${handle}`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      closeSearch()
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  if (!isSearchOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in" onClick={closeSearch} />
      <div className="fixed inset-x-0 top-0 z-50 bg-bluum-bg shadow-2xl animate-slide-in-up max-h-[80vh] overflow-hidden flex flex-col">
        {/* Search Input */}
        <div className="border-b border-bluum-border">
          <div className="max-w-[800px] mx-auto px-6 py-5">
            <form onSubmit={handleSubmit} className="flex items-center gap-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-bluum-text-muted flex-shrink-0">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search peptides..."
                className="flex-1 text-lg text-bluum-text bg-transparent outline-none placeholder-bluum-text-muted"
              />
              <button
                onClick={closeSearch}
                type="button"
                className="p-2 text-bluum-text-secondary hover:text-bluum-text transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[800px] mx-auto px-6 py-4">
            {query.length > 1 && results.length === 0 && (
              <p className="text-center text-bluum-text-secondary py-12">No results found for "{query}"</p>
            )}
            {results.length > 0 && (
              <div className="space-y-1">
                <p className="text-xs text-bluum-text-muted uppercase tracking-wider font-medium mb-3">
                  {results.length} result{results.length !== 1 ? 's' : ''}
                </p>
                {results.map(product => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product.handle)}
                    className="w-full flex items-center gap-4 p-3 rounded-bluum hover:bg-bluum-bg-alt transition-colors text-left"
                  >
                    <img
                      src={product.images[0]?.url}
                      alt={product.title}
                      className="w-14 h-14 object-cover rounded-lg bg-bluum-bg-alt"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-bluum-text truncate">{product.title}</p>
                      <p className="text-xs text-bluum-text-secondary">{product.productType}</p>
                    </div>
                    <p className="text-sm font-medium text-bluum-text">
                      {product.priceRange.minVariantPrice.amount !== product.priceRange.maxVariantPrice.amount
                        ? `From ${formatPrice(product.priceRange.minVariantPrice.amount)}`
                        : formatPrice(product.priceRange.minVariantPrice.amount)
                      }
                    </p>
                  </button>
                ))}
              </div>
            )}
            {query.length <= 1 && (
              <div className="text-center py-12">
                <p className="text-bluum-text-muted text-sm">Start typing to search our catalog...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default SearchModal
