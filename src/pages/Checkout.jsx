import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../store/cartStore";
import { formatPrice } from "../lib/utils";
import { createWooCommerceOrder } from "../api/orders";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getFreeShippingRemaining, clearCart } =
    useCartStore();
  const subtotal = getSubtotal();
  const freeShippingRemaining = getFreeShippingRemaining();
  const shipping = freeShippingRemaining <= 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [step, setStep] = useState("info"); // 'info' | 'shipping' | 'payment' | 'confirmed' | 'error'
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (step === "info") {
      setStep("shipping");
    } else if (step === "shipping") {
      setStep("payment");
    } else if (step === "payment") {
      await handlePlaceOrder();
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      // Validate form
      if (
        !form.email ||
        !form.firstName ||
        !form.lastName ||
        !form.address ||
        !form.city ||
        !form.state ||
        !form.zip
      ) {
        setErrorMessage("Please fill in all required fields");
        setIsLoading(false);
        return;
      }

      if (items.length === 0) {
        setErrorMessage("Your cart is empty");
        setIsLoading(false);
        return;
      }

      // Build order payload for WooCommerce
      const orderPayload = {
        customer: {
          email: form.email,
          firstName: form.firstName,
          lastName: form.lastName,
          phone: form.phone || "",
        },
        billing: {
          firstName: form.firstName,
          lastName: form.lastName,
          address1: form.address,
          address2: form.apartment || "",
          city: form.city,
          state: form.state,
          postcode: form.zip,
          country: "US", // Default to US, adjust if needed
          email: form.email,
          phone: form.phone || "",
        },
        shipping: {
          firstName: form.firstName,
          lastName: form.lastName,
          address1: form.address,
          address2: form.apartment || "",
          city: form.city,
          state: form.state,
          postcode: form.zip,
          country: "US",
        },
        lineItems: items.map((item) => ({
          productId: parseInt(item.productId),
          variationId: parseInt(item.variantId),
          quantity: item.quantity,
          subtotal: (parseFloat(item.price) * item.quantity).toFixed(2),
        })),
        shippingLines: [
          {
            method: shippingMethod,
            methodTitle:
              shippingMethod === "standard"
                ? "Standard Shipping (3-5 days)"
                : "Next-Day Shipping",
            total: shipping.toFixed(2),
          },
        ],
        paymentMethod: "gmpay", // Adjust based on your WC payment gateway key
        paymentMethodTitle: "GmPay",
        status: "pending", // Will be updated after payment on WC side
        total: total.toFixed(2),
      };

      console.log("Creating order with payload:", orderPayload);

      // Call backend to create WooCommerce order
      const orderResponse = await createWooCommerceOrder(orderPayload);
      console.log("Order created:", orderResponse);

      if (!orderResponse.id) {
        throw new Error("Order creation failed - no order ID returned");
      }

      // Clear cart after successful order creation
      clearCart();

      // Redirect to WordPress payment page
      const paymentUrl = `${import.meta.env.VITE_WP_BASE_URL}/checkout/order-pay/${orderResponse.id}/?pay_for_order=true&key=${orderResponse.orderKey || ""}`;
      window.location.href = paymentUrl;
    } catch (error) {
      console.error("Order submission error:", error);
      setErrorMessage(
        error.message || "Failed to place order. Please try again.",
      );
      setStep("error");
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0 && step !== "confirmed") {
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

  if (step === "confirmed") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-[480px] w-full mx-4 text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-heading-2 text-bluum-text mb-3">
            Order Confirmed!
          </h2>
          <p className="text-sm text-bluum-text-secondary mb-2">
            Order #BLM-{Math.floor(Math.random() * 9000) + 1000}
          </p>
          <p className="text-sm text-bluum-text-secondary mb-8">
            You'll receive a secure payment link via email shortly. Once payment
            is confirmed, your order will ship within 1-2 business days.
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <h1 className="text-heading-1 text-bluum-text mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-10">
          {["info", "shipping", "payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (["info"].includes(step) || i === 0) setStep(s);
                }}
                className={`flex items-center gap-2 text-sm font-medium capitalize transition-colors ${
                  step === s ? "text-bluum-text" : "text-bluum-text-muted"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                    step === s
                      ? "bg-bluum-text text-white"
                      : "bg-bluum-bg-alt text-bluum-text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                {s === "info"
                  ? "Information"
                  : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
              {i < 2 && <div className="w-8 h-px bg-bluum-border" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit}>
              {step === "info" && (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-bluum-text mb-4">
                    Contact Information
                  </h3>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                  />
                  <h3 className="text-sm font-semibold text-bluum-text mb-4 mt-6">
                    Shipping Address
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      required
                      className="px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                    />
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      required
                      className="px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                    />
                  </div>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Address"
                    required
                    className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                  />
                  <input
                    name="apartment"
                    value={form.apartment}
                    onChange={handleChange}
                    placeholder="Apartment, suite, etc. (optional)"
                    className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="City"
                      required
                      className="px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                    />
                    <input
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="State"
                      required
                      className="px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                    />
                    <input
                      name="zip"
                      value={form.zip}
                      onChange={handleChange}
                      placeholder="ZIP"
                      required
                      className="px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                    />
                  </div>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone (optional)"
                    className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
                  />
                </div>
              )}

              {step === "shipping" && (
                <div>
                  <h3 className="text-sm font-semibold text-bluum-text mb-4">
                    Shipping Method
                  </h3>
                  <div className="space-y-3">
                    <label
                      className={`flex items-center justify-between p-4 rounded-bluum-lg cursor-pointer transition-colors ${
                        shippingMethod === "standard"
                          ? "border-2 border-bluum-text bg-bluum-bg-alt/30"
                          : "border border-bluum-border hover:border-bluum-text/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="standard"
                          checked={shippingMethod === "standard"}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="text-sm font-medium text-bluum-text">
                            Standard Shipping (3-5 days)
                          </p>
                          <p className="text-xs text-bluum-text-secondary">
                            USPS Priority Mail
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-bluum-text">
                        {freeShippingRemaining <= 0 ? "FREE" : "$9.99"}
                      </span>
                    </label>
                    <label
                      className={`flex items-center justify-between p-4 rounded-bluum-lg cursor-pointer transition-colors ${
                        shippingMethod === "nextday"
                          ? "border-2 border-bluum-text bg-bluum-bg-alt/30"
                          : "border border-bluum-border hover:border-bluum-text/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="nextday"
                          checked={shippingMethod === "nextday"}
                          onChange={(e) => setShippingMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="text-sm font-medium text-bluum-text">
                            Next-Day Shipping
                          </p>
                          <p className="text-xs text-bluum-text-secondary">
                            UPS Next Day Air
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-bluum-text">
                        $24.99
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {step === "payment" && (
                <div>
                  <h3 className="text-sm font-semibold text-bluum-text mb-4">
                    Payment
                  </h3>
                  <div className="bg-bluum-bg-alt rounded-bluum-lg p-6 text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-bluum-text"
                      >
                        <rect
                          x="1"
                          y="4"
                          width="22"
                          height="16"
                          rx="2"
                          ry="2"
                        />
                        <line x1="1" y1="10" x2="23" y2="10" />
                      </svg>
                    </div>
                    <p className="text-sm text-bluum-text font-medium mb-1">
                      Secure Payment via GmPay
                    </p>
                    <p className="text-xs text-bluum-text-secondary leading-relaxed">
                      After you place your order, you'll be redirected to our
                      secure checkout to complete payment via GmPay. Your
                      information is protected and encrypted.
                    </p>
                  </div>
                </div>
              )}

              {step === "error" && (
                <div>
                  <div className="bg-red-50 rounded-bluum-lg p-6 text-center border border-red-200">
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
                      Order Error
                    </p>
                    <p className="text-xs text-red-700 leading-relaxed mb-4">
                      {errorMessage}
                    </p>
                    <button
                      onClick={() => {
                        setStep("info");
                        setErrorMessage("");
                      }}
                      className="text-xs text-red-700 hover:text-red-900 underline font-medium"
                    >
                      Go back to checkout
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full mt-8 py-4 rounded-bluum font-medium text-[15px] transition-colors ${
                  isLoading
                    ? "bg-bluum-text/50 text-white cursor-not-allowed"
                    : "bg-bluum-text text-white hover:bg-bluum-accent-hover"
                }`}
              >
                {isLoading
                  ? "Processing..."
                  : step === "info"
                    ? "Continue to Shipping"
                    : step === "shipping"
                      ? "Continue to Payment"
                      : "Place Order"}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-bluum-bg-alt rounded-bluum-lg p-6 sticky top-[100px]">
              <h3 className="text-sm font-semibold text-bluum-text mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-14 h-14 object-cover rounded-lg bg-white"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-bluum-text text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-bluum-text truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-bluum-text-secondary">
                        {item.variantTitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-bluum-text">
                        {formatPrice(parseFloat(item.price) * item.quantity)}
                      </p>
                      {item.compareAtPrice &&
                        parseFloat(item.compareAtPrice) * item.quantity >
                          parseFloat(item.price) * item.quantity && (
                          <p className="text-xs text-bluum-text-secondary line-through">
                            {formatPrice(
                              parseFloat(item.compareAtPrice) * item.quantity,
                            )}
                          </p>
                        )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-bluum-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-bluum-text-secondary">Subtotal</span>
                  <span className="text-bluum-text">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-bluum-text-secondary">Shipping</span>
                  <span className="text-bluum-text">
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold pt-2 border-t border-bluum-border">
                  <span className="text-bluum-text">Total</span>
                  <span className="text-bluum-text">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
