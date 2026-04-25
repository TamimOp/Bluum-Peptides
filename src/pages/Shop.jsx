import { useMemo } from "react";
import { useProductsQuery } from "../api/woocommerce";
import useFilterStore from "../store/filterStore";
import ProductGrid from "../components/product/ProductGrid";

const sortOptions = [
  { value: "alphabetical-asc", label: "Alphabetically, A-Z" },
  { value: "alphabetical-desc", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

const Shop = () => {
  const { inStockOnly, sortBy, setInStockOnly, setSortBy } = useFilterStore();
  const { data: products = [], isLoading, isError } = useProductsQuery();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (inStockOnly) {
      result = result.filter((p) => p.availableForSale);
    }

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
  }, [products, inStockOnly, sortBy]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
          <p className="text-sm text-bluum-text-secondary">
            Loading products...
          </p>
        </div>
      </div>
    );
  }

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
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* In Stock Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-bluum-text">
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

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-bluum-text">
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm text-bluum-text bg-transparent border-none outline-none cursor-pointer font-medium"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} columns={4} />

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-bluum-text-secondary">
              No products match your filters.
            </p>
            <button
              onClick={() => {
                setInStockOnly(false);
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
