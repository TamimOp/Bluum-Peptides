import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";
import { formatPrice } from "../lib/utils";
import { handoffToWooCheckout } from "../api/wpCheckout";

const Checkout = () => {
  const { items, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  const [errorMessage, setErrorMessage] = useState("");
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    if (items.length === 0) return;
    startedRef.current = true;

    handoffToWooCheckout(items).catch((error) => {
      console.error("Checkout handoff error:", error);
      setErrorMessage(
        error?.message || "Could not reach the secure checkout. Please try again.",
      );
    });
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-2 text-bluum-text mb-3">
            Your cart is empty
          </h2>
          <Link
            to="/shop"
            className="text-sm text-bluum-text-secondary underline"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[760px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="bg-bluum-bg-alt rounded-bluum-lg p-8 text-center">
          {errorMessage ? (
            <>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <p className="text-sm text-red-900 font-medium mb-2">
                Checkout unavailable
              </p>
              <p className="text-xs text-red-700 leading-relaxed mb-6">
                {errorMessage}
              </p>
              <button
                onClick={() => {
                  startedRef.current = false;
                  setErrorMessage("");
                }}
                className="px-6 py-3 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors"
              >
                Try again
              </button>
            </>
          ) : (
            <>
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <span className="block w-8 h-8 border-2 border-bluum-text/20 border-t-bluum-text rounded-full animate-spin" />
              </div>
              <p className="text-sm text-bluum-text font-medium mb-1">
                Redirecting to secure checkout…
              </p>
              <p className="text-xs text-bluum-text-secondary leading-relaxed">
                Your cart ({items.length} item{items.length === 1 ? "" : "s"} ·{" "}
                {formatPrice(subtotal)}) is being transferred to our secure
                WooCommerce checkout. You'll be able to choose any payment
                method available on the site.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
