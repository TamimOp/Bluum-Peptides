import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../../store/cartStore";
import { formatPrice } from "../../lib/utils";
import { useProductsQuery } from "../../api/woocommerce";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/scrollLock";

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

const CartDrawer = () => {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getFreeShippingProgress,
    getFreeShippingRemaining,
    addItem,
  } = useCartStore();

  const navigate = useNavigate();
  const { data: allProducts = [] } = useProductsQuery();

  const shippingInsuranceProduct = allProducts.find(
    (p) => p.title === "Shipping Insurance",
  );
  const isShippingInsuranceInCart = items.some(
    (item) => item.title === "Shipping Insurance",
  );

  const subtotal = getSubtotal();
  const freeShippingProgress = getFreeShippingProgress();
  const freeShippingRemaining = getFreeShippingRemaining();

  useEffect(() => {
    if (!isOpen) return;

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isOpen]);

  const getLinePrice = (item) => parseFloat(item.price) * item.quantity;
  const getLineCompareAtPrice = (item) => {
    const compareAt = item.compareAtPrice
      ? parseFloat(item.compareAtPrice)
      : parseFloat(item.price);
    return compareAt * item.quantity;
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-white/40 backdrop-blur-md z-[60] animate-fade-in cursor-close-outside"
        onClick={closeCart}
      />

      <div className="fixed top-4 bottom-4 right-4 z-[60] bg-[#fffdfa] w-[calc(100%-2rem)] md:w-[650px] shadow-2xl rounded-[10px] animate-slide-in-right flex flex-col overflow-hidden">
        {items.length === 0 ? (
          <div className="relative flex flex-col h-full bg-[#fffdfa] pt-6 px-8">
            <button
              onClick={closeCart}
              className="absolute top-6 right-8 p-1 text-black hover:opacity-70 transition-opacity"
            >
              <svg
                role="presentation"
                strokeWidth="2"
                focusable="false"
                width="24"
                height="24"
                className="icon icon-close"
                viewBox="0 0 24 24"
              >
                <path
                  d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343"
                  stroke="currentColor"
                />
              </svg>
            </button>
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center pt-10">
              <div className="relative mb-6">
                <div className="w-[72px] h-[72px] bg-[#F5F5F5] rounded-full flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-black"
                  >
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#D5E5F2] rounded-full flex items-center justify-center text-[13px] font-semibold text-black border-2 border-white">
                  0
                </div>
              </div>
              <p className="text-[#1a1a1a] text-[17px] font-medium mb-8 mt-2">
                Your cart is empty
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="px-6 py-[13px] rounded-xl bg-[#D5E5F2] hover:bg-[#c2d6e6] transition-colors text-black text-[15px] font-medium"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full bg-[#fffdfa]">
            <div className="px-8 pt-8 pb-5 flex-shrink-0">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[24px] font-semibold text-black tracking-tight leading-none h5 m-0">
                    Cart
                  </h2>
                  <div className="bg-[#D5E5F2] text-black text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center justify-center min-w-[22px] min-h-[22px]">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </div>
                </div>
                <button
                  onClick={closeCart}
                  type="button"
                  className="p-1 -mr-1 text-black hover:opacity-70 transition-opacity cursor-pointer"
                >
                  <svg
                    role="presentation"
                    strokeWidth="2"
                    focusable="false"
                    width="24"
                    height="24"
                    className="icon icon-close"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17.658 6.343 6.344 17.657M17.658 17.657 6.344 6.343"
                      stroke="currentColor"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-3 md:gap-[14px]">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-6 h-6 md:w-7 md:h-7 bg-[#D5E5F2] rounded-full flex items-center justify-center shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      role="presentation"
                      className="text-black md:w-4 md:h-4"
                    >
                      <path
                        d="M3 6h11v9H3zM14 10h4.586a1 1 0 0 1 .707.293l2.414 2.414A1 1 0 0 1 22 13.414V15h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="7"
                        cy="17"
                        r="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="17"
                        cy="17"
                        r="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                  <p className="text-[14px] md:text-[16px] text-black leading-[1.35] md:leading-normal">
                    {freeShippingRemaining > 0 ? (
                      <>
                        Add{" "}
                        <span className="font-semibold">
                          {formatPrice(freeShippingRemaining)}
                        </span>{" "}
                        more to unlock free shipping
                      </>
                    ) : (
                      "You've unlocked free shipping!"
                    )}
                  </p>
                </div>
                <div className="w-full h-[6px] bg-[#F1F1F1] overflow-hidden rounded-full">
                  <div
                    className="h-full bg-[#C8DAE8] transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, freeShippingProgress)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="px-8 flex-shrink-0">
              <hr className="border-t border-gray-200" />
            </div>

            <div className="flex-1 overflow-y-auto px-5 md:px-8 py-4 md:py-6">
              <div className="space-y-4 md:space-y-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 md:gap-4 items-start pb-3 md:pb-4"
                  >
                    <Link
                      to={`/products/${item.handle}`}
                      onClick={closeCart}
                      className="block shrink-0 relative bg-[#F9F9F9] rounded border border-gray-100 mix-blend-multiply"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-[84px] h-[84px] md:w-[96px] md:h-[96px] object-cover rounded p-1 mix-blend-multiply"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 pt-0.5 md:pt-1">
                      <div className="flex justify-between items-start gap-3 md:gap-4">
                        <div className="flex flex-col gap-[3px] md:gap-[4px]">
                          <Link
                            to={`/products/${item.handle}`}
                            onClick={closeCart}
                            className="text-[16px] md:text-[20px] font-bold text-black uppercase block leading-tight hover:opacity-80 transition-opacity"
                          >
                            {item.title}
                          </Link>
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-tight text-[#24201f]">
                            <p className="text-[16px] md:text-[20px] font-medium text-[#24201f]">
                              {formatPrice(getLinePrice(item))}
                            </p>
                            {getLineCompareAtPrice(item) >
                              getLinePrice(item) && (
                              <p className="text-[13px] md:text-[16px] text-[#a1a1a1] line-through font-medium">
                                {formatPrice(getLineCompareAtPrice(item))}
                              </p>
                            )}
                          </div>
                          <p className="text-[14px] md:text-[18px] leading-tight text-[#24201f] mt-0">
                            {item.variantTitle}
                          </p>
                          {item.bundleLabel &&
                            getLineCompareAtPrice(item) >
                              getLinePrice(item) && (
                              <p className="inline-flex items-center gap-1.5 rounded-full bg-[#24201f0d] px-3 md:px-3.5 py-1.5 md:py-[6px] text-[13px] md:text-[16px] font-bold text-[#24201f] w-fit mt-1 leading-none">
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
                        <div className="flex flex-col items-center gap-1.5 md:gap-2">
                          <input
                            type="number"
                            min="1"
                            step="1"
                            max="43"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (!isNaN(val) && val > 0) {
                                updateQuantity(item.id, val);
                              }
                            }}
                            className="w-[44px] h-[40px] md:w-[48px] md:h-[43px] border border-gray-300 rounded-lg text-center text-[14px] md:text-[15px] text-black mb-1 focus:outline-none focus:border-black appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            aria-label="Change quantity"
                          />
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[14px] md:text-[16px] text-black underline underline-offset-[3px] hover:opacity-70 transition-opacity"
                            aria-label={`Remove ${item.title}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {!isShippingInsuranceInCart && shippingInsuranceProduct && (
                  <div className="pt-1 md:pt-2">
                    <h3 className="text-[13px] md:text-[16px] font-semibold text-black mb-2 md:mb-3 pl-[16px] md:pl-[20px]">
                      Don't Risk a Lost Package
                    </h3>
                    <div className="flex items-center justify-between px-3 md:px-[14px] py-2 md:py-[10px] border border-[#c5c8d1] rounded-[8px] bg-transparent">
                      <div className="flex items-center gap-2.5 md:gap-3">
                        <div className="w-[52px] h-[52px] md:w-[64px] md:h-[64px] flex-shrink-0 flex items-center justify-center">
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
                          <span className="text-[12px] md:text-[13px] text-[#1a1a1a]">
                            {shippingInsuranceProduct.title}
                          </span>
                          <span className="text-[12px] md:text-[13px] text-gray-500">
                            {formatPrice(
                              shippingInsuranceProduct.variants[0].price.amount,
                            )}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          addItem(
                            shippingInsuranceProduct,
                            shippingInsuranceProduct.variants[0],
                            1,
                          );
                        }}
                        className="px-2.5 py-1.5 bg-[#D5E5F2] hover:bg-[#c2d6e6] text-black text-[12px] md:text-[13px] font-medium rounded transition-colors"
                      >
                        + Secure It
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 py-4 md:px-8 md:py-6 bg-[#fffdfa] flex-shrink-0 border-t border-gray-200">
              <div className="flex flex-col gap-4 md:gap-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[20px] md:text-[24px] font-semibold text-black tracking-tight leading-none h5 m-0">
                    Total
                  </span>
                  <span className="text-[20px] md:text-[24px] font-semibold text-black tracking-tight leading-none h5 m-0">
                    {formatPrice(subtotal)} USD
                  </span>
                </div>

                <form
                  action="/cart"
                  method="POST"
                  className="flex flex-col gap-3 md:gap-4"
                >
                  <label className="flex items-start gap-[10px] cursor-pointer group shrink-0">
                    <div className="pt-[3px] shrink-0">
                      <input
                        type="checkbox"
                        required
                        className="w-4 h-4 rounded-[3px] border-gray-400 text-black focus:ring-0 cursor-pointer accent-black"
                        defaultChecked
                      />
                    </div>
                    <span className="text-[14px] md:text-[16px] text-[#24201F] font-normal leading-[1.35] md:leading-[1.5] pr-1">
                      I acknowledge that all products in this order are intended
                      for laboratory research purposes only, are not for human
                      or animal consumption, and I agree to the{" "}
                      <a
                        href="#"
                        target="_blank"
                        className="underline underline-offset-[3px] text-black hover:text-black/80"
                      >
                        Terms & Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="/pages/indemnity-waiver"
                        target="_blank"
                        className="underline underline-offset-[3px] text-black hover:text-black/80"
                      >
                        Indemnity Waiver
                      </a>
                      .
                    </span>
                  </label>

                  <p className="text-[14px] md:text-[16px] text-[#24201F] font-normal leading-[1.4] md:leading-[1.5]">
                    Proceed to secure checkout. You can complete your purchase
                    as a guest — signing in is optional.
                  </p>

                  <div className="mt-1 md:mt-2 w-full">
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                        navigate("/checkout");
                      }}
                      className="flex w-full py-3 md:py-[16px] rounded-bluum bg-[#D5E5F2] hover:bg-[#c2d6e6] text-black text-center font-medium text-[16px] md:text-[20px] items-center justify-center gap-2 transition-colors border-none cursor-pointer"
                    >
                      <svg
                        role="presentation"
                        fill="none"
                        focusable="false"
                        strokeWidth="2"
                        width="18"
                        height="18"
                        className="icon icon-picto-lock -mt-[1px]"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M17 11.082V7.5a5 5 0 1 0-10 0v3.582"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7.5 11.5h9a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z"
                          fill="none"
                          stroke="currentColor"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Checkout
                    </button>
                  </div>
                </form>

                <div className="flex justify-center pt-0 md:pt-1">
                  <div className="flex items-center gap-2 text-[13px] md:text-[15px] text-black font-normal">
                    <svg
                      role="presentation"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      width="17"
                      height="17"
                      className="md:w-[19px] md:h-[19px]"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M6.333 11.5V8a4.5 4.5 0 1 1 9 0v3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 11.5h11a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6.5a1 1 0 0 1 1-1Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    30 Day Money Back Guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
