import { Link } from "react-router-dom";
import { useState } from "react";
import useCartStore from "../../store/cartStore";
import useUIStore from "../../store/uiStore";
import { formatPrice } from "../../lib/utils";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { openQuickAdd } = useUIStore();
  const { addItem } = useCartStore();

  const mainImage = product.images[0]?.url;
  const hoverImage = product.images[1]?.url || mainImage;
  const price = product.priceRange.minVariantPrice;
  const maxPrice = product.priceRange.maxVariantPrice;
  const hasMultiplePrices = price.amount !== maxPrice.amount;
  const isSoldOut = !product.availableForSale;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.variants.length === 1) {
      addItem(product, product.variants[0]);
    } else {
      openQuickAdd(product);
    }
  };

  return (
    <div
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={`/products/${product.handle}`}
        state={{ initialProduct: product }}
        className="block"
      >
        {/* Image Container */}
        <div className="relative aspect-square rounded-[16px] overflow-hidden bg-[#E8E8E8] mb-4">
          <style>
            {`
              .custom-img-size {
                max-width: min(var(--image-mobile-max-width, var(--image-max-width, 100%)), 100%);
              }
              @media screen and (min-width: 700px) {
                .custom-img-size {
                  max-width: min(var(--image-max-width, 100%), 100%);
                }
              }
            `}
          </style>
          <img
            src={isHovered ? hoverImage : mainImage}
            alt={product.title}
            className="custom-img-size w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Sold Out Badge */}
          {isSoldOut && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="bg-white/90 text-bluum-text text-xs font-semibold px-4 py-1.5 rounded-full">
                Sold Out
              </span>
            </div>
          )}

          {/* Quick Add Button */}
          {!isSoldOut && (
            <div className="absolute bottom-6 right-6 z-10 transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden sm:block">
              <button
                onClick={handleQuickAdd}
                className="w-max px-6 py-3 bg-[rgb(200,218,232)] hover:bg-[rgb(200,218,232)]/90 text-[#24201F] text-[18px] font-medium rounded-[9px] shadow-sm flex items-center justify-center transition-colors"
              >
                + Quick add
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-1 items-start">
          <h3 className="text-[18px] md:text-[20px] leading-[1.5] font-medium text-bluum-text group-hover:underline decoration-bluum-text-muted underline-offset-4">
            {product.title}
          </h3>
          <p className="text-[18px] md:text-[20px] leading-[1.5] text-bluum-text">
            {hasMultiplePrices
              ? `From ${formatPrice(price.amount)}`
              : formatPrice(price.amount)}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
