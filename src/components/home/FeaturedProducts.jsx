import { useRef } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../product/ProductCard";
import { useFeaturedProductsQuery } from "../../api/woocommerce";

const FeaturedProducts = () => {
  const { data: products = [], isLoading } = useFeaturedProductsQuery(15);
  const displayProducts = products
    .filter((p) => p.title !== "Shipping Insurance")
    .slice(0, 10);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 lg:py-16 w-full overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between mb-10">
          <h2
            className="text-bluum-text text-[32px] md:text-[40px] leading-tight tracking-tight font-medium"
            style={{ WebkitFontSmoothing: "antialiased" }}
          >
            Featured Peptides
          </h2>
          <Link
            to="/shop"
            className="group hidden sm:inline-flex items-center justify-center px-[22px] py-[10px] bg-[#EEEDEB] hover:bg-[#E2E1DE] text-[#24201F] rounded-full text-[18px] md:text-[20px] font-medium transition-all"
          >
            <span>Shop Peptides</span>
            <span className="max-w-0 opacity-0 group-hover:max-w-[20px] group-hover:ml-1.5 group-hover:opacity-100 transition-all duration-300 ease-out flex items-center overflow-hidden">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      {/* Horizontal Scroll Carousel */}
      <div className="relative group/carousel w-full">
        <style>
          {`
            .carousel-track {
              margin-left: 24px;
              width: calc(100vw - 24px);
            }
            .carousel-item {
              width: 74vw;
            }
            @media (min-width: 700px) {
              .carousel-item {
                width: 36vw;
              }
            }
            @media (min-width: 1024px) {
              .carousel-track {
                margin-left: max(40px, calc((100vw - 1300px) / 2 + 40px));
                width: calc(100vw - max(40px, calc((100vw - 1300px) / 2 + 40px)));
              }
              .carousel-item {
                /* Inner width: min(100vw, 1300px) - 80px (for px-10 left+right) */
                /* Minus 3 gaps of 24px = 72px */
                /* Divide by 4 to get exactly 4 items in the container width */
                width: calc((min(100vw, 1300px) - 80px - 72px) / 4);
              }
            }
          `}
        </style>
        <div
          ref={scrollRef}
          className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory scrollbar-hide carousel-track gap-4 lg:gap-6"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {isLoading && (
            <div className="snap-start shrink-0 carousel-item">
              <div className="aspect-square rounded-[16px] bg-[#F3F2EF] flex items-center justify-center text-sm text-bluum-text-secondary">
                Loading...
              </div>
            </div>
          )}
          {displayProducts.map((product, index) => (
            <div key={product.id} className="snap-start shrink-0 carousel-item">
              <ProductCard product={product} />
            </div>
          ))}
          {/* Spacer for proper right-end scrolling padding */}
          <div
            className="shrink-0 w-[8px] lg:w-[calc(max(40px,calc((100vw-1300px)/2+40px))-24px)]"
            aria-hidden="true"
          ></div>
        </div>

        {/* Carousel Arrows */}
        <button
          onClick={scrollLeft}
          className="absolute left-[max(24px,calc((100vw-1300px)/2+40px))] top-[38%] -translate-y-1/2 w-12 h-12 bg-white rounded-full items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 disabled:opacity-0 hover:bg-gray-50 z-10 hidden md:flex text-[#24201F]"
          aria-label="Previous"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={scrollRight}
          className="absolute right-[max(24px,calc((100vw-1300px)/2+40px))] top-[38%] -translate-y-1/2 w-12 h-12 bg-white rounded-full items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 disabled:opacity-0 hover:bg-gray-50 z-10 hidden md:flex text-[#24201F]"
          aria-label="Next"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="sm:hidden text-center mt-4 px-6 md:px-0">
        <Link
          to="/shop"
          className="inline-flex items-center justify-center px-8 py-3 bg-[#EEEDEB] text-[#24201F] rounded-full text-[18px] md:text-[20px] font-medium w-full"
        >
          Shop Peptides
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProducts;
