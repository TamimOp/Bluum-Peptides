import { useEffect, useState } from "react";
import useUIStore from "../../store/uiStore";
import useCartStore from "../../store/cartStore";
import { formatPrice } from "../../lib/utils";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

const QuickAddModal = () => {
  const { quickAddProduct, closeQuickAdd } = useUIStore();
  const { addItem } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(0);

  useEffect(() => {
    if (!quickAddProduct) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [quickAddProduct]);

  if (!quickAddProduct) return null;

  const product = quickAddProduct;
  const variant = product.variants[selectedVariant];

  const handleAddToCart = () => {
    addItem(product, variant);
    closeQuickAdd();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in"
        onClick={closeQuickAdd}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-bluum-xl shadow-2xl max-w-[480px] w-full animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6 pb-4">
            <h3 className="text-lg font-semibold text-bluum-text">
              {product.title}
            </h3>
            <button
              onClick={closeQuickAdd}
              className="p-1 text-bluum-text-secondary hover:text-bluum-text transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Image */}
          <div className="px-6">
            <img
              src={product.images[0]?.url}
              alt={product.title}
              className="w-full aspect-square object-cover rounded-bluum-lg bg-bluum-bg-alt"
            />
          </div>

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="px-6 pt-4">
              <p className="text-xs font-medium text-bluum-text-secondary uppercase tracking-wider mb-2">
                Size
              </p>
              <div className="flex gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(i)}
                    className={`px-4 py-2 rounded-bluum text-sm font-medium transition-all ${
                      i === selectedVariant
                        ? "bg-bluum-text text-white"
                        : "bg-bluum-bg-alt text-bluum-text hover:bg-bluum-bg-card"
                    } ${!v.availableForSale ? "opacity-40 line-through cursor-not-allowed" : ""}`}
                    disabled={!v.availableForSale}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price + Add to Cart */}
          <div className="px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xl font-semibold text-bluum-text">
                {formatPrice(variant.price.amount)}
              </p>
              {variant.availableForSale ? (
                <span className="text-xs text-green-700 font-medium bg-green-50 px-2 py-1 rounded-full">
                  In Stock
                </span>
              ) : (
                <span className="text-xs text-red-700 font-medium bg-red-50 px-2 py-1 rounded-full">
                  Sold Out
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!variant.availableForSale}
              className="w-full py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {variant.availableForSale ? "Add to Cart" : "Sold Out"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickAddModal;
