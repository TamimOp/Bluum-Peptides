import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useUIStore from "../../store/uiStore";
import { useSearchProductsQuery } from "../../api/woocommerce";
import { formatPrice } from "../../lib/utils";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

const SearchModal = () => {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { data: results = [] } = useSearchProductsQuery(debouncedQuery);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isSearchOpen) {
      setQuery("");
      setDebouncedQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isSearchOpen]);

  useEffect(() => {
    const value = query.trim();
    if (value.length > 1) {
      const timer = setTimeout(() => setDebouncedQuery(value), 150);
      return () => clearTimeout(timer);
    } else {
      setDebouncedQuery("");
    }
  }, [query]);

  const handleProductClick = (handle) => {
    closeSearch();
    navigate(`/products/${handle}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      closeSearch();
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  if (!isSearchOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-white/40 backdrop-blur-md z-[60] animate-fade-in cursor-close-outside"
        onClick={closeSearch}
      />

      {/* Floating Drawer */}
      <div className="fixed top-4 bottom-4 right-4 z-[60] bg-[#fffdfa] w-[calc(100%-2rem)] md:w-[650px] shadow-2xl rounded-[10px] animate-slide-in-right flex flex-col pt-12 px-10">
        {/* Search Input Area */}
        <div className="relative w-full">
          <form
            onSubmit={handleSubmit}
            className={`flex items-center pb-2 border-b-[2px] transition-colors duration-300 ${query.length > 0 ? "border-[#24201f]" : "border-[#24201f1f] focus-within:border-[#24201f]"}`}
          >
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for..."
              className="flex-1 text-2xl md:text-[32px] font-bold text-bluum-text bg-transparent outline-none placeholder-bluum-text-secondary tracking-tight"
            />
            <button
              onClick={closeSearch}
              type="button"
              className="text-bluum-text hover:opacity-70 transition-opacity ml-4 flex-shrink-0"
              aria-label="Close search"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto mt-8 pb-12">
          {query.length > 1 && results.length === 0 && (
            <p className="text-bluum-text-secondary">
              No results found for "{query}"
            </p>
          )}
          {results.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs text-bluum-text-muted uppercase tracking-wider font-medium mb-4">
                {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              {results.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleProductClick(product.handle)}
                  className="w-full flex items-center gap-4 p-3 -mx-3 rounded-bluum hover:bg-bluum-bg-alt transition-colors text-left"
                >
                  <img
                    src={product.images[0]?.url}
                    alt={product.title}
                    className="w-16 h-16 object-cover rounded-lg bg-bluum-bg-alt border border-bluum-border/50"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-bluum-text truncate">
                      {product.title}
                    </p>
                    <p className="text-sm text-bluum-text-secondary mt-0.5">
                      {product.productType}
                    </p>
                  </div>
                  <p className="text-[15px] font-semibold text-bluum-text">
                    {product.priceRange.minVariantPrice.amount !==
                    product.priceRange.maxVariantPrice.amount
                      ? `From ${formatPrice(product.priceRange.minVariantPrice.amount)}`
                      : formatPrice(product.priceRange.minVariantPrice.amount)}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchModal;
