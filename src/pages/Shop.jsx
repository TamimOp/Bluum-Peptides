import { useEffect, useMemo, useState } from "react";
import { useProductsQuery } from "../api/woocommerce";
import useFilterStore from "../store/filterStore";
import ProductGrid from "../components/product/ProductGrid";

const PriceRangeDropdown = ({
  selectedMinPrice,
  selectedMaxPrice,
  priceBounds,
  onMinChange,
  onMaxChange,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="relative inline-block">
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

      {isOpen && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 z-50 bg-[#FFFDFA] border border-bluum-border rounded-[18px] p-4 shadow-lg"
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
                value={
                  selectedMinPrice === priceBounds.min ? "" : selectedMinPrice
                }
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
                placeholder={priceBounds.max}
                value={
                  selectedMaxPrice === priceBounds.max ? "" : selectedMaxPrice
                }
                onChange={onMaxChange}
                autoComplete="off"
                aria-label="To price"
                className="w-full text-right bg-transparent border-none outline-none text-[18px] lg:text-[22px] font-medium leading-none tabular-nums p-0 m-0 focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none placeholder:text-[#9ea3a8]"
                style={{ MozAppearance: "textfield", textAlignLast: "end" }}
              />
            </label>
          </div>
        </div>
      )}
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

  const filteredProducts = useMemo(() => {
    let result = [...products].filter(p => p.title !== "Shipping Insurance");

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

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        {/* Filters Bar */}
        <div className="flex flex-wrap items-start xl:items-center justify-between gap-4 xl:gap-6 mb-8">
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
