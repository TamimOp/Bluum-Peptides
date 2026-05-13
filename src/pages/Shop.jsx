import { useEffect, useMemo, useState } from "react";
import { useProductsQuery } from "../api/woocommerce";
import useFilterStore from "../store/filterStore";
import ProductGrid from "../components/product/ProductGrid";
import { lockBodyScroll, unlockBodyScroll } from "../lib/scrollLock";

const PriceRangeDropdown = ({
  selectedMinPrice,
  selectedMaxPrice,
  priceBounds,
  onMinChange,
  onMaxChange,
  isOpen,
  onToggle,
  mobilePanel = false,
}) => {
  // Mobile-only inner content (no extra rounded card) so it sits flush inside the modal
  const mobileInner = (
    <div className="w-full">
      <div className="flex flex-col gap-4">
        <div className="relative h-8 px-3">
          <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-1 rounded-full bg-[#dfdeda]" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-bluum-text"
            style={{
              left: `calc(${priceBounds.max > priceBounds.min ? ((selectedMinPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100 : 0}% + 12px)`,
              right: `calc(${priceBounds.max > priceBounds.min ? 100 - ((selectedMaxPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100 : 0}% + 12px)`,
            }}
          />

          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={selectedMinPrice}
            onChange={(e) => onMinChange(e)}
            className="price-range-thumb absolute inset-0 w-full z-30"
            aria-label="From price"
          />
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={selectedMaxPrice}
            onChange={(e) => onMaxChange(e)}
            className="price-range-thumb absolute inset-0 w-full z-20"
            aria-label="To price"
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 bg-white rounded-lg border border-[#eee] px-3 py-2 w-1/2">
            <span className="text-sm font-medium text-bluum-text">$</span>
            <input
              type="number"
              inputMode="numeric"
              min={priceBounds.min}
              max={priceBounds.max}
              placeholder={priceBounds.min}
              value={
                selectedMinPrice === priceBounds.min ? "" : selectedMinPrice
              }
              onChange={onMinChange}
              className="w-full text-right bg-transparent border-none outline-none text-[16px] font-medium tabular-nums p-0 m-0 focus:ring-0"
            />
          </label>

          <div className="text-center text-sm">to</div>

          <label className="flex items-center gap-2 bg-white rounded-lg border border-[#eee] px-3 py-2 w-1/2">
            <span className="text-sm font-medium text-bluum-text">$</span>
            <input
              type="number"
              inputMode="numeric"
              min={priceBounds.min}
              max={priceBounds.max}
              placeholder={priceBounds.max}
              value={
                selectedMaxPrice === priceBounds.max ? "" : selectedMaxPrice
              }
              onChange={onMaxChange}
              className="w-full text-right bg-transparent border-none outline-none text-[16px] font-medium tabular-nums p-0 m-0 focus:ring-0"
            />
          </label>
        </div>
      </div>
    </div>
  );

  const desktopPanel = (
    <div
      className={`bg-[#FFFDFA] border border-bluum-border rounded-[18px] p-4 shadow-lg absolute top-full left-1/2 -translate-x-1/2 mt-4 z-50`}
      style={{ width: "689px", maxWidth: "90vw" }}
    >
      <div className="grid grid-cols-[88px_1fr_88px] lg:grid-cols-[100px_1fr_100px] items-center gap-3 lg:gap-5">
        <label className="h-12 lg:h-14 rounded-[12px] border border-bluum-border bg-[#fcfcfc] px-3 flex items-center justify-between gap-1 text-bluum-text cursor-text">
          <span className="text-[18px] lg:text-[22px] font-medium text-bluum-text leading-none">
            $
          </span>
          <input
            type="number"
            inputMode="numeric"
            min={priceBounds.min}
            max={priceBounds.max}
            placeholder={priceBounds.min}
            value={selectedMinPrice === priceBounds.min ? "" : selectedMinPrice}
            onChange={onMinChange}
            autoComplete="off"
            aria-label="From price"
            className="w-full text-right bg-transparent border-none outline-none text-[18px] lg:text-[22px] font-medium leading-none tabular-nums p-0 m-0 focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none placeholder:text-[#9ea3a8]"
            style={{ MozAppearance: "textfield", textAlignLast: "end" }}
          />
        </label>

        <div className="relative h-10 lg:h-12 px-1">
          <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 rounded-full bg-[#dfdeda]" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-bluum-text"
            style={{
              left: `${priceBounds.max > priceBounds.min ? ((selectedMinPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100 : 0}%`,
              right: `${priceBounds.max > priceBounds.min ? 100 - ((selectedMaxPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100 : 0}%`,
            }}
          />

          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={selectedMinPrice}
            onChange={(e) => onMinChange(e)}
            className="price-range-thumb absolute inset-0 w-full"
            aria-label="From price"
          />
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            value={selectedMaxPrice}
            onChange={(e) => onMaxChange(e)}
            className="price-range-thumb absolute inset-0 w-full"
            aria-label="To price"
          />
        </div>

        <label className="h-12 lg:h-14 rounded-[12px] border border-bluum-border bg-[#fcfcfc] px-3 flex items-center justify-between gap-1 text-bluum-text cursor-text">
          <span className="text-[18px] lg:text-[22px] font-medium text-bluum-text leading-none">
            $
          </span>
          <input
            type="number"
            inputMode="numeric"
            min={priceBounds.min}
            max={priceBounds.max}
            placeholder={
              selectedMaxPrice === priceBounds.max ? "" : selectedMaxPrice
            }
            value={selectedMaxPrice === priceBounds.max ? "" : selectedMaxPrice}
            onChange={onMaxChange}
            autoComplete="off"
            aria-label="To price"
            className="w-full text-right bg-transparent border-none outline-none text-[18px] lg:text-[22px] font-medium leading-none tabular-nums p-0 m-0 focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none placeholder:text-[#9ea3a8]"
            style={{ MozAppearance: "textfield", textAlignLast: "end" }}
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className={mobilePanel ? "w-full" : "relative inline-block"}>
      {!mobilePanel && (
        <button
          onClick={onToggle}
          className="flex items-center gap-2 text-xl font-bold text-bluum-text"
        >
          Price
          <svg
            className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M6 8l4 4 4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {mobilePanel ? mobileInner : isOpen && desktopPanel}
    </div>
  );
};

const sortOptions = [
  { value: "alphabetical-asc", label: "Alphabetically, A-Z" },
  { value: "alphabetical-desc", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

const getProductMinPrice = (product) =>
  Number.parseFloat(product?.priceRange?.minVariantPrice?.amount || 0);

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const Shop = () => {
  const {
    inStockOnly,
    priceRange,
    sortBy,
    setInStockOnly,
    setPriceRange,
    setSortBy,
  } = useFilterStore();
  const { data: products = [], isLoading, isError } = useProductsQuery();
  const [priceDropdownOpen, setPriceDropdownOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [mobilePriceOpen, setMobilePriceOpen] = useState(false);

  const [selectedMinPrice, selectedMaxPrice] = priceRange;

  const priceBounds = useMemo(() => {
    if (products.length === 0) {
      return { min: 0, max: 0 };
    }

    const prices = products
      .map(getProductMinPrice)
      .filter((price) => Number.isFinite(price));

    if (prices.length === 0) {
      return { min: 0, max: 0 };
    }

    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [products]);

  useEffect(() => {
    if (products.length === 0) return;

    const isInitialDefault =
      selectedMinPrice === 0 && selectedMaxPrice === 200 && priceBounds.max > 0;

    if (isInitialDefault) {
      setPriceRange([priceBounds.min, priceBounds.max]);
      return;
    }

    const nextMin = clamp(selectedMinPrice, priceBounds.min, priceBounds.max);
    const nextMax = clamp(selectedMaxPrice, priceBounds.min, priceBounds.max);

    if (nextMin > nextMax) {
      setPriceRange([priceBounds.min, priceBounds.max]);
      return;
    }

    if (nextMin !== selectedMinPrice || nextMax !== selectedMaxPrice) {
      setPriceRange([nextMin, nextMax]);
    }
  }, [
    priceBounds.max,
    priceBounds.min,
    products.length,
    selectedMaxPrice,
    selectedMinPrice,
    setPriceRange,
  ]);

  useEffect(() => {
    if (!mobileFiltersOpen) {
      setMobileSortOpen(false);
      setMobilePriceOpen(false);
      return;
    }
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [mobileFiltersOpen]);

  const filteredProducts = useMemo(() => {
    let result = [...products].filter((p) => p.title !== "Shipping Insurance");

    if (inStockOnly) {
      result = result.filter((p) => p.availableForSale);
    }

    result = result.filter((p) => {
      const price = getProductMinPrice(p);
      return price >= selectedMinPrice && price <= selectedMaxPrice;
    });

    switch (sortBy) {
      case "alphabetical-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "alphabetical-desc":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "price-asc":
        result.sort(
          (a, b) =>
            parseFloat(a.priceRange.minVariantPrice.amount) -
            parseFloat(b.priceRange.minVariantPrice.amount),
        );
        break;
      case "price-desc":
        result.sort(
          (a, b) =>
            parseFloat(b.priceRange.minVariantPrice.amount) -
            parseFloat(a.priceRange.minVariantPrice.amount),
        );
        break;
    }

    return result;
  }, [products, inStockOnly, selectedMaxPrice, selectedMinPrice, sortBy]);

  const onMinPriceChange = (event) => {
    const nextMin = Number.parseInt(event.target.value, 10);
    const safeMin = clamp(nextMin, priceBounds.min, selectedMaxPrice);
    setPriceRange([safeMin, selectedMaxPrice]);
  };

  const onMaxPriceChange = (event) => {
    const nextMax = Number.parseInt(event.target.value, 10);
    const safeMax = clamp(nextMax, selectedMinPrice, priceBounds.max);
    setPriceRange([selectedMinPrice, safeMax]);
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
          <p className="text-sm text-bluum-text-secondary">
            Unable to load products right now.
          </p>
        </div>
      </div>
    );
  }

  const mobileApplyCount =
    (inStockOnly ? 1 : 0) +
    (selectedMinPrice !== priceBounds.min ||
    selectedMaxPrice !== priceBounds.max
      ? 1
      : 0);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        {/* Filters Bar - hidden on mobile, visible md+ */}
        <div className="hidden md:flex flex-wrap items-start xl:items-center justify-between gap-4 xl:gap-6 mb-8">
          {/* In Stock Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-bluum-text">
              In stock only
            </span>
            <button
              onClick={() => setInStockOnly(!inStockOnly)}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                inStockOnly ? "bg-bluum-text" : "bg-bluum-border"
              }`}
              role="switch"
              aria-checked={inStockOnly}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                  inStockOnly ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>

          {/* Price Range Dropdown */}
          <PriceRangeDropdown
            selectedMinPrice={selectedMinPrice}
            selectedMaxPrice={selectedMaxPrice}
            priceBounds={priceBounds}
            onMinChange={onMinPriceChange}
            onMaxChange={onMaxPriceChange}
            isOpen={priceDropdownOpen}
            onToggle={() => setPriceDropdownOpen(!priceDropdownOpen)}
          />

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-bluum-text">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xl text-bluum-text bg-transparent border-none outline-none cursor-pointer font-medium appearance-none pr-6"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <svg
              className="w-5 h-5 -ml-6 text-bluum-text pointer-events-none"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 8l4 4 4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Mobile filter floating button */}
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="fixed left-1/2 bottom-6 z-50 -translate-x-1/2 bg-black text-white rounded-[12px] px-6 py-3 shadow-md flex items-center gap-3 md:hidden"
          aria-label="Open filters"
        >
          <svg
            role="presentation"
            fill="none"
            focusable="false"
            strokeWidth="2"
            width="18"
            height="18"
            className="icon icon-filter"
            viewBox="0 0 20 14"
          >
            <path
              d="M1 2C0.447715 2 0 2.44772 0 3C0 3.55228 0.447715 4 1 4V2ZM1 4H5V2H1V4Z"
              fill="currentColor"
            ></path>
            <path
              d="M1 10C0.447715 10 0 10.4477 0 11C0 11.5523 0.447715 12 1 12V10ZM1 12H11V10H1V12Z"
              fill="currentColor"
            ></path>
            <path
              d="M10 2H9V4H10V2ZM19 4C19.5523 4 20 3.55228 20 3C20 2.44772 19.5523 2 19 2V4ZM10 4H19V2H10V4Z"
              fill="currentColor"
            ></path>
            <path
              d="M16 10H15V12H16V10ZM19 12C19.5523 12 20 11.5523 20 11C20 10.4477 19.5523 10 19 10V12ZM16 12H19V10H16V12Z"
              fill="currentColor"
            ></path>
            <circle cx="7" cy="3" r="2" stroke="currentColor"></circle>
            <circle cx="13" cy="11" r="2" stroke="currentColor"></circle>
          </svg>
          Filter and sort
        </button>

        {/* Mobile filters bottom sheet */}
        {mobileFiltersOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              style={{
                opacity: 1,
                background: "rgba(255, 253, 250, 0.3)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
              onClick={() => setMobileFiltersOpen(false)}
            />

            <div
              className="fixed bottom-0 left-0 right-0 z-50 h-[70vh] w-full overflow-visible"
              style={{
                animation:
                  "slideUpFromBottom 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                height: "70vh",
              }}
            >
              <div className="relative h-full w-full overflow-visible">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="absolute left-1/2 top-[-50px] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFDFA] text-[#9CA3AF] shadow-[0_12px_30px_rgba(15,23,42,0.12)] transition-colors hover:text-[#6B7280]"
                  aria-label="Close filters"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                <div className="flex h-full flex-col overflow-hidden rounded-t-[28px] bg-white">
                  <div className="flex h-full flex-col overflow-y-auto pt-6">
                    {/* Sort by - Collapsible */}
                    <div className="border-b border-[#24201f1f]">
                      <button
                        onClick={() => setMobileSortOpen(!mobileSortOpen)}
                        className="w-full px-6 py-5 flex items-center gap-4 text-left group"
                      >
                        <div className="w-[48px] h-[48px] flex-shrink-0 flex items-center justify-center">
                          <div
                            className={`w-[48px] h-[48px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                              mobileSortOpen
                                ? "bg-[#24201f] text-[#fffdfb]"
                                : "bg-[#f2f2f2] text-[#24201F]"
                            }`}
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className={`transition-transform duration-300 ease-in-out origin-center ${
                                mobileSortOpen ? "rotate-45" : ""
                              }`}
                            >
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                          </div>
                        </div>
                        <span className="text-[24px] font-medium text-[#24201F] flex-1">
                          Sort by
                        </span>
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          mobileSortOpen
                            ? "max-h-[400px] opacity-100 pb-[20px]"
                            : "max-h-0 opacity-0 pb-0"
                        }`}
                      >
                        <div className="pl-[90px] pr-6 lg:pl-20">
                          <div className="flex flex-col gap-2">
                            {sortOptions.map((opt) => {
                              const selected = sortBy === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  onClick={() => setSortBy(opt.value)}
                                  className="w-full flex items-center gap-2 text-left bg-white"
                                >
                                  <span
                                    className={`w-4 h-4 rounded-sm flex items-center justify-center border ${selected ? "bg-[#d9e8f2] border-[#bcd4e6]" : "border-[#e8e8e8]"}`}
                                  >
                                    {selected ? (
                                      <svg
                                        width="10"
                                        height="8"
                                        viewBox="0 0 14 10"
                                        fill="none"
                                      >
                                        <path
                                          d="M1 5L5 9L13 1"
                                          stroke="#1f3a5f"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    ) : null}
                                  </span>
                                  <span className="text-[16px] md:text-[18px] text-[#24201F]">
                                    {opt.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* In stock only */}
                    <div className="border-b border-[#24201f1f] px-6 py-5">
                      <div className="flex items-center justify-between">
                        <span className="text-[20px] font-medium text-[#24201F]">
                          In stock only
                        </span>
                        <button
                          onClick={() => setInStockOnly(!inStockOnly)}
                          className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                            inStockOnly ? "bg-bluum-text" : "bg-bluum-border"
                          }`}
                          role="switch"
                          aria-checked={inStockOnly}
                        >
                          <span
                            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                              inStockOnly ? "translate-x-5" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Price - Collapsible */}
                    <div className="border-b border-[#24201f1f]">
                      <button
                        onClick={() => setMobilePriceOpen(!mobilePriceOpen)}
                        className="w-full px-6 py-5 flex items-center gap-4 text-left group"
                      >
                        <div className="w-[48px] h-[48px] flex-shrink-0 flex items-center justify-center">
                          <div
                            className={`w-[48px] h-[48px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                              mobilePriceOpen
                                ? "bg-[#24201f] text-[#fffdfb]"
                                : "bg-[#f2f2f2] text-[#24201F]"
                            }`}
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className={`transition-transform duration-300 ease-in-out origin-center ${
                                mobilePriceOpen ? "rotate-45" : ""
                              }`}
                            >
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                          </div>
                        </div>
                        <span className="text-[24px] font-medium text-[#24201F] flex-1">
                          Price
                        </span>
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          mobilePriceOpen
                            ? "max-h-[500px] opacity-100 pb-[20px]"
                            : "max-h-0 opacity-0 pb-0"
                        }`}
                      >
                        <div className="pl-[68px] pr-6 lg:pl-20">
                          <PriceRangeDropdown
                            selectedMinPrice={selectedMinPrice}
                            selectedMaxPrice={selectedMaxPrice}
                            priceBounds={priceBounds}
                            onMinChange={onMinPriceChange}
                            onMaxChange={onMaxPriceChange}
                            isOpen={true}
                            onToggle={() => {}}
                            mobilePanel={true}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto pb-6" />
                  </div>

                  <div className="p-6">
                    <button
                      onClick={() => setMobileFiltersOpen(false)}
                      className="w-full bg-[#d9e8f2] text-black py-3 rounded-[10px] font-medium"
                    >
                      Apply ({mobileApplyCount})
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <style>{`@keyframes slideUpFromBottom {0% {transform: translateY(100%);}100% {transform: translateY(0);} }`}</style>
          </>
        )}

        {/* Product Grid */}
        {isLoading && products.length === 0 && (
          <p className="text-sm text-bluum-text-secondary mb-6">
            Loading products...
          </p>
        )}

        <ProductGrid products={filteredProducts} columns={4} />

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-bluum-text-secondary">
              No products match your filters.
            </p>
            <button
              onClick={() => {
                setInStockOnly(false);
                setPriceRange([priceBounds.min, priceBounds.max]);
                setSortBy("alphabetical-asc");
              }}
              className="mt-3 text-sm text-bluum-text underline underline-offset-2"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
