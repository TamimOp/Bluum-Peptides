import { Link } from "react-router-dom";
import { useState } from "react";
import bluumLogo from "../../assets/bluum.svg";
import { subscribeNewsletter } from "../../api/cf7";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (status.state === "loading") return;
    setStatus({ state: "loading", message: "" });
    try {
      await subscribeNewsletter(email);
      setStatus({
        state: "success",
        message: "You have been subscribed to our newsletter.",
      });
      setEmail("");
    } catch (err) {
      setStatus({
        state: "error",
        message: err.message || "Subscription failed. Please try again.",
      });
    }
  };

  return (
    <footer className="bg-[#c8dae8] text-[#24201F] font-medium text-[16px] lg:text-[20px]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-8 md:py-16">
          {/* Desktop Layout - 4 columns side by side */}
          <div className="hidden lg:flex lg:justify-between lg:gap-10 mb-12">
            {/* Column 1 - Newsletter */}
            <div className="flex flex-col gap-6 lg:w-[28%]">
              <Link to="/">
                <img
                  src={bluumLogo}
                  alt="Bluum"
                  className="w-[300px] h-[89.5px] object-contain"
                />
              </Link>
              <div className="text-[#24201F] leading-relaxed">
                <p className="font-normal">
                  Stay in the loop on the latest products and discounts.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="w-full">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    required
                    disabled={status.state === "loading"}
                    className="w-full bg-transparent border border-[#24201F]/30 rounded-lg px-4 py-3 text-[16px] lg:text-[20px] text-[#24201F] placeholder-[#24201F]/70 focus:outline-none focus:border-[#24201F] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={status.state === "loading"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#24201F] hover:opacity-75 transition-opacity disabled:opacity-50"
                  >
                    <svg
                      width="6"
                      height="10"
                      viewBox="0 0 6 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M1 1L5 5L1 9" />
                    </svg>
                  </button>
                </div>
                {status.state === "success" && (
                  <div className="mt-3 flex items-center gap-2 bg-green-100 text-green-800 rounded-lg px-3 py-2">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="flex-shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{status.message}</span>
                  </div>
                )}
                {status.state === "error" && (
                  <p className="mt-2 text-red-700">{status.message}</p>
                )}
              </form>
            </div>

            {/* Column 2 - Menu Links */}
            <div className="lg:w-[18%]">
              <ul className="flex flex-col gap-3">
                {[
                  { href: "/shop", label: "Shop" },
                  { href: "/contact", label: "Contact Us" },
                  {
                    href: "/policies/terms-of-service",
                    label: "Terms of Service",
                  },
                  {
                    href: "/policies/privacy-policy",
                    label: "Your privacy choices",
                  },
                  { href: "/track", label: "Track Your Order" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="font-medium inline-block hover:opacity-75 transition-opacity break-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Policy Links */}
            <div className="lg:w-[18%]">
              <ul className="flex flex-col gap-3">
                {[
                  { href: "/policies/privacy-policy", label: "Privacy Policy" },
                  {
                    href: "/policies/refund-policy",
                    label: "Returns & Refunds",
                  },
                  {
                    href: "/pages/indemnity-waiver",
                    label: "Waiver Agreement",
                  },
                  {
                    href: "/policies/shipping-policy",
                    label: "Shipping Policy",
                  },
                  {
                    href: "/pages/payment-billing-policy",
                    label: "Payment & Billing Policy",
                  },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="font-medium inline-block hover:opacity-75 transition-opacity break-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 - Contact Info */}
            <div className="lg:w-[20%]">
              <div className="text-[#24201F] leading-relaxed space-y-4">
                <div>
                  <p className="font-bold">Phone:</p>
                  <p className="font-normal">(737) 255-8783</p>
                </div>
                <div>
                  <p className="font-bold">Address:</p>
                  <p className="font-normal">
                    30 N Gould St Ste N <br />
                    Sheridan, WY 82801
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden flex flex-col gap-8 md:gap-12 mb-8 md:mb-12">
            {/* Newsletter Section */}
            <div className="flex flex-col gap-6">
              <Link to="/">
                <img
                  src={bluumLogo}
                  alt="Bluum"
                  className="w-[300px] h-[89.5px] object-contain"
                />
              </Link>
              <div className="text-[#24201F] leading-relaxed">
                <p className="font-normal">
                  Stay in the loop on the latest products and discounts.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="w-full max-w-[500px]">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    required
                    disabled={status.state === "loading"}
                    className="w-full bg-transparent border border-[#24201F]/30 rounded-lg px-4 py-3 md:py-4 text-[16px] lg:text-[20px] text-[#24201F] placeholder-[#24201F]/70 focus:outline-none focus:border-[#24201F] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={status.state === "loading"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#24201F] hover:opacity-75 transition-opacity disabled:opacity-50"
                  >
                    <svg
                      width="6"
                      height="10"
                      viewBox="0 0 6 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M1 1L5 5L1 9" />
                    </svg>
                  </button>
                </div>
                {status.state === "success" && (
                  <div className="mt-3 flex items-center gap-2 bg-green-100 text-green-800 rounded-lg px-3 py-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="md:w-[18px] md:h-[18px] flex-shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{status.message}</span>
                  </div>
                )}
                {status.state === "error" && (
                  <p className="mt-2 text-red-700">{status.message}</p>
                )}
              </form>
            </div>

            {/* 2 Column Grid for menus */}
            <div className="grid grid-cols-2 gap-8 md:gap-12">
              {/* Column 1 - Menu Links */}
              <div>
                <ul className="flex flex-col gap-2 md:gap-3">
                  {[
                    { href: "/shop", label: "Shop" },
                    { href: "/contact", label: "Contact Us" },
                    {
                      href: "/policies/terms-of-service",
                      label: "Terms of Service",
                    },
                    {
                      href: "/policies/privacy-policy",
                      label: "Your privacy choices",
                    },
                    { href: "/track", label: "Track Your Order" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="font-medium inline-block hover:opacity-75 transition-opacity break-all"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2 - Policy Links */}
              <div>
                <ul className="flex flex-col gap-2 md:gap-3">
                  {[
                    {
                      href: "/policies/privacy-policy",
                      label: "Privacy Policy",
                    },
                    {
                      href: "/policies/refund-policy",
                      label: "Returns & Refunds",
                    },
                    {
                      href: "/pages/indemnity-waiver",
                      label: "Waiver Agreement",
                    },
                    {
                      href: "/policies/shipping-policy",
                      label: "Shipping Policy",
                    },
                    {
                      href: "/pages/payment-billing-policy",
                      label: "Payment & Billing Policy",
                    },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="font-medium inline-block hover:opacity-75 transition-opacity break-all"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Info - Mobile/Tablet only */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div>
                <p className="font-bold mb-1">Phone:</p>
                <p className="font-medium">(737) 255-8783</p>
              </div>
              <div>
                <p className="font-bold mb-1">Address:</p>
                <p className="font-normal">
                  30 N Gould St Ste N <br />
                  Sheridan, WY 82801
                </p>
              </div>
            </div>
          </div>

          {/* Social & Copyright */}
          <div className="flex flex-col gap-4 md:gap-6 pt-8 md:pt-12 lg:pt-0">
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/15129032399"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-75 transition-opacity"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="md:w-[27px] md:h-[27px]"
                >
                  <path d="M19.354 4.552a10.336 10.336 0 0 0-7.36-3.052C6.257 1.5 1.588 6.168 1.586 11.905a10.383 10.383 0 0 0 1.39 5.202L1.5 22.5l5.516-1.447c1.52.83 3.232 1.266 4.973 1.266h.004c5.736 0 10.404-4.668 10.406-10.405a10.342 10.342 0 0 0-3.045-7.362Zm-7.36 16.01h-.004a8.639 8.639 0 0 1-4.402-1.205l-.316-.188-3.274.859.874-3.192-.206-.327a8.626 8.626 0 0 1-1.322-4.603c.002-4.769 3.882-8.649 8.653-8.649a8.59 8.59 0 0 1 6.115 2.537 8.596 8.596 0 0 1 2.53 6.119c-.002 4.769-3.881 8.649-8.649 8.649Zm4.744-6.477c-.26-.13-1.539-.76-1.777-.846-.239-.087-.412-.13-.585.13s-.672.846-.823 1.02c-.152.173-.304.195-.564.064-.26-.13-1.097-.404-2.09-1.29-.773-.69-1.295-1.54-1.447-1.801-.152-.26-.016-.401.114-.53.116-.117.26-.304.39-.456.13-.152.173-.26.26-.434.087-.173.043-.325-.022-.455s-.584-1.41-.802-1.93c-.21-.508-.425-.439-.584-.447a10.498 10.498 0 0 0-.499-.01.955.955 0 0 0-.693.326c-.239.26-.91.89-.91 2.169 0 1.28.931 2.516 1.061 2.69.13.174 1.834 2.8 4.442 3.926.62.268 1.105.428 1.482.548.623.198 1.19.17 1.638.103.5-.074 1.538-.629 1.755-1.236.216-.607.216-1.128.151-1.236-.064-.109-.238-.174-.498-.304v-.001Z" />
                </svg>
              </a>
              <a
                href="mailto:hello@bluumpeptides.com"
                aria-label="Email"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-75 transition-opacity"
              >
                <svg
                  width="17"
                  height="13"
                  viewBox="0 0 18 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="md:w-[22px] md:h-[17px]"
                >
                  <path
                    clipRule="evenodd"
                    d="M1 2.5A1.5 1.5 0 0 1 2.5 1h13A1.5 1.5 0 0 1 17 2.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 1 11.5v-9Z"
                  ></path>
                  <path d="m16 2-5.61 4.506c-.82.659-1.96.659-2.78 0L2 2"></path>
                </svg>
              </a>
            </div>
            <p>© 2026, Bluum</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
