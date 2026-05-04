import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";
import { formatPrice } from "../lib/utils";
import { useProductsQuery } from "../api/woocommerce";

const Cart = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    getFreeShippingProgress,
    getFreeShippingRemaining,
    addItem,
  } = useCartStore();

  const { data: allProducts = [] } = useProductsQuery();
  const shippingInsuranceProduct = allProducts.find(p => p.title === "Shipping Insurance");
  const isShippingInsuranceInCart = items.some(item => item.title === "Shipping Insurance");

  const subtotal = getSubtotal();
  const freeShippingRemaining = getFreeShippingRemaining();
  const freeShippingProgress = getFreeShippingProgress();

  const getLinePrice = (item) => parseFloat(item.price) * item.quantity;
  const getLineCompareAtPrice = (item) => {
    const compareAt = item.compareAtPrice
      ? parseFloat(item.compareAtPrice)
      : parseFloat(item.price);
    return compareAt * item.quantity;
  };

  const DiscountIcon = () => (
    <svg
      role="presentation"
      fill="none"
      focusable="false"
      strokeWidth="1.5"
      width="14"
      height="13"
      className="icon icon-discount"
      viewBox="0 0 14 13"
    >
      <path
        d="M7.25 11.383a1.74 1.74 0 0 0 2.195.105c.478-.35.957-.722 1.39-1.155.433-.433.804-.912 1.154-1.39.486-.662.45-1.588-.104-2.195a65.945 65.945 0 0 0-4.97-4.896 1.588 1.588 0 0 0-.75-.377c-1.017-.197-3.552-.613-4.177.012-.625.624-.208 3.16-.011 4.176.055.28.186.537.376.75a65.976 65.976 0 0 0 4.896 4.97Z"
        fill="none"
        stroke="currentColor"
      />
      <path
        d="M5.729 5.227a1.036 1.036 0 1 0-1.466-1.466 1.036 1.036 0 0 0 1.466 1.466Z"
        fill="currentColor"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <h1 className="text-heading-1 text-bluum-text mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <svg
              width="56"
              height="56"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-bluum-text-muted mx-auto mb-5"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="text-bluum-text-secondary mb-4">Your cart is empty</p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Free Shipping Bar */}
            <div className="mb-8 p-4 rounded-bluum-lg bg-bluum-bg-alt">
              {freeShippingRemaining > 0 ? (
                <>
                  <p className="text-sm text-bluum-text-secondary mb-2">
                    Add{" "}
                    <strong className="text-bluum-text">
                      {formatPrice(freeShippingRemaining)}
                    </strong>{" "}
                    more for free shipping
                  </p>
                  <div className="w-full h-2 bg-bluum-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-bluum-text rounded-full transition-all duration-500"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </>
              ) : (
                <p className="text-sm text-green-700 font-medium flex items-center gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  You've unlocked free shipping!
                </p>
              )}
            </div>

            {/* Items */}
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-5 p-5 rounded-bluum-lg bg-bluum-bg-alt/50 border border-bluum-border"
                >
                  <Link to={`/products/${item.handle}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded-bluum bg-bluum-bg-alt flex-shrink-0"
                    />
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col gap-1">
                        <Link
                          to={`/products/${item.handle}`}
                          className="text-[15px] font-medium text-bluum-text hover:underline"
                        >
                          {item.title}
                        </Link>
                        <div className="flex items-baseline gap-2 flex-wrap text-[#24201f]">
                          <p className="text-[20px] font-medium text-[#24201f] leading-none">
                            {formatPrice(getLinePrice(item))}
                          </p>
                          {getLineCompareAtPrice(item) > getLinePrice(item) && (
                            <p className="text-[16px] text-[#a1a1a1] line-through font-medium leading-none">
                              {formatPrice(getLineCompareAtPrice(item))}
                            </p>
                          )}
                        </div>
                        <p className="text-[18px] leading-tight text-[#24201f] mt-0">
                          {item.variantTitle}
                        </p>
                        {item.bundleLabel &&
                          getLineCompareAtPrice(item) > getLinePrice(item) && (
                            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#24201f0d] px-3.5 py-[6px] text-[16px] font-bold text-[#24201f] w-fit mt-1 leading-none">
                              <DiscountIcon />
                              <span>
                                {item.bundleLabel} (-
                                {formatPrice(
                                  getLineCompareAtPrice(item) -
                                    getLinePrice(item),
                                )}
                                )
                              </span>
                            </p>
                          )}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-bluum-text-muted hover:text-red-500 transition-colors p-1"
                      >
                        <svg
                          width="18"
                          height="18"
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
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-bluum-border rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-9 h-9 flex items-center justify-center text-bluum-text-secondary hover:bg-bluum-bg-alt transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="w-10 h-9 flex items-center justify-center text-sm font-medium text-bluum-text">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-9 h-9 flex items-center justify-center text-bluum-text-secondary hover:bg-bluum-bg-alt transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right" />
                    </div>
                  </div>
                </div>
              ))}
              {!isShippingInsuranceInCart && shippingInsuranceProduct && (
                  <div className="pt-2">
                    <h3 className="text-[14px] md:text-[16px] font-semibold text-black mb-3 pl-[20px]">Don't Risk a Lost Package</h3>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-[8px] bg-transparent">
                      <div className="flex items-center gap-3">
                        <div className="w-[64px] h-[64px] flex-shrink-0 flex items-center justify-center">
                          {shippingInsuranceProduct.images?.[0]?.url ? (
                            <img 
                              src={shippingInsuranceProduct.images[0].url} 
                              alt={shippingInsuranceProduct.title}
                              className="w-full h-full object-contain mix-blend-multiply"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-100 rounded-md"></div>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[13px] text-[#1a1a1a]">{shippingInsuranceProduct.title}</span>
                          <span className="text-[13px] text-gray-500">{formatPrice(shippingInsuranceProduct.variants[0].price.amount)}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          addItem(shippingInsuranceProduct, shippingInsuranceProduct.variants[0], 1);
                        }}
                        className="px-3 py-1.5 bg-[#D5E5F2] hover:bg-[#c2d6e6] text-black text-[13px] font-medium rounded transition-colors"
                      >
                        + Secure It
                      </button>
                    </div>
                  </div>
                )}
            </div>

            {/* Summary */}
            <div className="border-t border-bluum-border pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-bluum-text-secondary">
                  Subtotal
                </span>
                <span className="text-lg font-semibold text-bluum-text">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-xs text-bluum-text-muted mb-6">
                Shipping & taxes calculated at checkout.
              </p>
              <Link
                to="/checkout"
                className="block w-full py-4 rounded-bluum bg-bluum-text text-white text-center font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/shop"
                className="block w-full py-3 text-center text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors mt-2"
              >
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
