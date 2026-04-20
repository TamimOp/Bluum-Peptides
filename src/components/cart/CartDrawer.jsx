import { Link } from "react-router-dom";
import useCartStore from "../../store/cartStore";
import { formatPrice } from "../../lib/utils";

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
  } = useCartStore();

  const subtotal = getSubtotal();
  const freeShippingProgress = getFreeShippingProgress();
  const freeShippingRemaining = getFreeShippingRemaining();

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
                ></path>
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
            {/* Header Area */}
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
                    ></path>
                  </svg>
                </button>
              </div>

              {/* Free Shipping Tier Progress */}
              <div className="flex flex-col gap-[14px]">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-7 h-7 bg-[#D5E5F2] rounded-full flex items-center justify-center shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      role="presentation"
                      className="text-black"
                    >
                      <path
                        d="M3 6h11v9H3zM14 10h4.586a1 1 0 0 1 .707.293l2.414 2.414A1 1 0 0 1 22 13.414V15h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <circle
                        cx="7"
                        cy="17"
                        r="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      ></circle>
                      <circle
                        cx="17"
                        cy="17"
                        r="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      ></circle>
                    </svg>
                  </span>
                  <p className="text-[16px] text-black">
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

            {/* Line Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-start pb-4">
                    <Link
                      to={`/products/${item.handle}`}
                      onClick={closeCart}
                      className="block shrink-0 relative bg-[#F9F9F9] rounded border border-gray-100 mix-blend-multiply"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-[96px] h-[96px] object-cover rounded p-1 mix-blend-multiply"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex flex-col gap-[2px]">
                          <Link
                            to={`/products/${item.handle}`}
                            onClick={closeCart}
                            className="text-[20px] font-bold text-black uppercase block leading-tight hover:opacity-80 transition-opacity"
                          >
                            {item.title}
                          </Link>
                          <p className="text-[20px] text-gray-500 font-medium leading-tight">
                            {formatPrice(item.price)}
                          </p>
                          <p className="text-[18px] text-gray-500 mt-0.5">
                            {item.variantTitle}
                          </p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <input
                            type="number"
                            min="1"
                            step="1"
                            max="43"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (!isNaN(val) && val > 0)
                                updateQuantity(item.id, val);
                            }}
                            className="w-[48px] h-[43px] border border-gray-300 rounded-lg text-center text-[15px] text-black mb-1 focus:outline-none focus:border-black appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            aria-label="Change quantity"
                          />
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[16px] text-black underline underline-offset-[3px] hover:opacity-70 transition-opacity"
                            aria-label={`Remove ${item.title}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-6 bg-[#fffdfa] flex-shrink-0 border-t border-gray-200">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[24px] font-semibold text-black tracking-tight leading-none h5 m-0">
                    Total
                  </span>
                  <span className="text-[24px] font-semibold text-black tracking-tight leading-none h5 m-0">
                    {formatPrice(subtotal)} USD
                  </span>
                </div>

                <form
                  action="/cart"
                  method="POST"
                  className="flex flex-col gap-4"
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
                    <span className="text-[16px] text-[#24201F] font-normal leading-[1.5] pr-1">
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

                  <p className="text-[16px] text-[#24201F] font-normal leading-[1.5]">
                    You must sign in to check out. If you're not signed in,
                    Secure Checkout will redirect you to sign in first.
                  </p>

                  <div className="mt-2 w-full">
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                      }}
                      className="flex w-full py-[16px] rounded-bluum bg-[#D5E5F2] hover:bg-[#c2d6e6] text-black text-center font-medium text-[20px] items-center justify-center gap-2 transition-colors border-none cursor-pointer"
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
                          d="M3.236 18.182a5.071 5.071 0 0 0 4.831 4.465 114.098 114.098 0 0 0 7.865-.001 5.07 5.07 0 0 0 4.831-4.464 23.03 23.03 0 0 0 .165-2.611c0-.881-.067-1.752-.165-2.61a5.07 5.07 0 0 0-4.83-4.465c-1.311-.046-2.622-.07-3.933-.069a109.9 109.9 0 0 0-3.933.069 5.07 5.07 0 0 0-4.83 4.466 23.158 23.158 0 0 0-.165 2.609c0 .883.067 1.754.164 2.61Z"
                          fill="currentColor"
                          fillOpacity=".12"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M17 8.43V6.285A5 5 0 0 0 7 6.286V8.43"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                        <path
                          d="M12 17.714a2.143 2.143 0 1 0 0-4.286 2.143 2.143 0 0 0 0 4.286Z"
                          stroke="currentColor"
                        ></path>
                      </svg>
                      Secure Checkout
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-black font-semibold text-[18px] mt-1">
                    <span aria-hidden="true" className="shrink-0 -mt-[1px]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 56 56"
                        width="22"
                        height="22"
                        fill="currentColor"
                      >
                        <path d="M23.6641 52.3985C26.6172 55.375 29.3594 55.3516 32.3126 52.3985L35.9219 48.8125C36.2969 48.461 36.625 48.3203 37.1172 48.3203H42.1797C46.3749 48.3203 48.3204 46.3985 48.3204 42.1797V37.1172C48.3204 36.625 48.461 36.2969 48.8124 35.9219L52.3749 32.3125C55.3749 29.3594 55.3514 26.6172 52.3749 23.6641L48.8124 20.0547C48.461 19.7031 48.3204 19.3516 48.3204 18.8829V13.7969C48.3204 9.625 46.3985 7.6563 42.1797 7.6563H37.1172C36.625 7.6563 36.2969 7.5391 35.9219 7.1875L32.3126 3.6016C29.3594.625 26.6172.6485 23.6641 3.6016L20.0547 7.1875C19.7032 7.5391 19.3516 7.6563 18.8828 7.6563H13.7969C9.6016 7.6563 7.6563 9.5782 7.6563 13.7969V18.8829C7.6563 19.3516 7.5391 19.7031 7.1876 20.0547L3.6016 23.6641C.6251 26.6172.6485 29.3594 3.6016 32.3125L7.1876 35.9219C7.5391 36.2969 7.6563 36.625 7.6563 37.1172V42.1797C7.6563 46.375 9.6016 48.3203 13.7969 48.3203H18.8828C19.3516 48.3203 19.7032 48.461 20.0547 48.8125L23.6641 52.3985ZM24.0391 39.7891C23.3126 39.7891 22.8438 39.5547 22.4923 39.1563L14.6641 30.4609C14.336 30.086 14.1485 29.6172 14.1485 29.125C14.1485 28.0234 14.9923 27.2031 16.1876 27.2031C16.8204 27.2031 17.2891 27.4141 17.711 27.8594L23.9219 34.7266L35.9923 17.7344C36.461 17.0547 36.9297 16.7734 37.7501 16.7734C38.8985 16.7734 39.7188 17.6172 39.7188 18.7188C39.7188 19.1172 39.5547 19.586 39.2969 19.9609L25.6328 39.0625C25.2813 39.5078 24.7423 39.7891 24.0391 39.7891Z"></path>
                      </svg>
                    </span>
                    <span className="tracking-tight">
                      30 Day Money Back Guarantee
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
