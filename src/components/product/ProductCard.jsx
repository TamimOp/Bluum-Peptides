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

          {/* Quick Add Button - mobile circular + desktop quick add */}
          {!isSoldOut && (
            <>
              {/* Mobile small circular button (36x36) */}
              <div className="absolute bottom-2 right-2 z-10 sm:hidden">
                <button
                  onClick={handleQuickAdd}
                  aria-label={`Quick add ${product.title}`}
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md"
                >
                  <svg
                    role="presentation"
                    fill="none"
                    strokeWidth="2"
                    focusable="false"
                    width="16"
                    height="14"
                    className="icon icon-quick-buy-cart"
                    viewBox="0 0 16 14"
                  >
                    <path
                      d="M7.75 4.75H2.283a1 1 0 0 0-.97 1.244l1.574 6.25a1 1 0 0 0 .97.756h7.787a1 1 0 0 0 .97-.756l1.573-6.25a1 1 0 0 0-.97-1.244H7.75Zm0 0V1"
                      stroke="#24201fb3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>
              </div>

              {/* Desktop quick add */}
              <div className="absolute bottom-6 right-6 z-10 transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hidden sm:block">
                <button
                  onClick={handleQuickAdd}
                  className="w-max px-6 py-3 bg-[rgb(200,218,232)] hover:bg-[rgb(200,218,232)]/90 text-[#24201F] text-[18px] font-medium rounded-[9px] shadow-sm flex items-center justify-center transition-colors"
                >
                  + Quick add
                </button>
              </div>
            </>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-0.5 md:gap-1 items-start">
          <h3 className="text-[16px] md:text-[20px] leading-[1.5] font-medium text-bluum-text group-hover:underline decoration-bluum-text-muted underline-offset-4">
            {product.title}
          </h3>
          <p className="text-[14px] md:text-[20px] leading-[1.5] text-bluum-text">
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
