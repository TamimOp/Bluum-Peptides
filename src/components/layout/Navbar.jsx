import { Link, useLocation } from "react-router-dom";
import useCartStore from "../../store/cartStore";
import useUIStore from "../../store/uiStore";
import bluumLogo from "../../assets/bluum.svg";

const Navbar = () => {
  const location = useLocation();
  const { items, openCart } = useCartStore();
  const { openSearch, openMobileMenu } = useUIStore();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/shop", label: "Shop" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#fffdfa00] backdrop-blur-[20px]">
      <div className="max-w-[1400px] mx-auto px-[20px] lg:px-10 py-[18px] lg:py-[34px]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 lg:gap-8 w-full">
          {/* Main Nav Area */}
          <div className="flex items-center justify-start lg:justify-center order-1 lg:order-2 gap-1 lg:gap-8">
            {/* Mobile Hamburger */}
            <button
              onClick={openMobileMenu}
              className="lg:hidden tap-area p-1 text-bluum-text hover:text-bluum-text-secondary transition-colors flex items-center justify-center"
              aria-label="Open menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            {/* Mobile Search */}
            <button
              onClick={openSearch}
              className="sm:hidden tap-area p-1 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt flex items-center justify-center"
              aria-label="Search"
            >
              <svg
                role="presentation"
                strokeWidth="2"
                focusable="false"
                width="22"
                height="22"
                className="icon icon-search"
                viewBox="0 0 22 22"
              >
                <circle
                  cx="11"
                  cy="10"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                ></circle>
                <path
                  d="m16 15 3 3"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>

            {/* Desktop Links */}
            <nav
              className="hidden lg:flex items-center gap-8"
              role="navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-[20px] font-medium text-[#1A1A1A] hover:opacity-70 transition-opacity duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Logo Area */}
          <div className="flex items-center justify-center lg:justify-start order-2 lg:order-1">
            <Link
              to="/"
              className="w-[100px] sm:w-[120px] flex-shrink-0 flex items-center"
            >
              <img
                src={bluumLogo}
                alt="Bluum"
                width="120"
                height="120"
                className="w-full h-auto"
              />
            </Link>
          </div>

          {/* Secondary Nav Area */}
          <div className="flex items-center justify-end order-3 gap-1">
            {/* Desktop Search */}
            <button
              onClick={openSearch}
              className="hidden sm:flex p-1 items-center justify-center text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
              aria-label="Search"
            >
              <svg
                role="presentation"
                strokeWidth="2"
                focusable="false"
                width="22"
                height="22"
                className="icon icon-search"
                viewBox="0 0 22 22"
              >
                <circle
                  cx="11"
                  cy="10"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                ></circle>
                <path
                  d="m16 15 3 3"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>

            {/* Account */}
            <Link
              to="/account/login"
              className="hidden sm:flex p-1 items-center justify-center text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
              aria-label="Account"
            >
              <svg
                role="presentation"
                strokeWidth="2"
                focusable="false"
                width="22"
                height="22"
                className="icon icon-account"
                viewBox="0 0 22 22"
              >
                <circle
                  cx="11"
                  cy="7"
                  r="4"
                  fill="none"
                  stroke="currentColor"
                ></circle>
                <path
                  d="M3.5 19c1.421-2.974 4.247-5 7.5-5s6.079 2.026 7.5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                ></path>
              </svg>
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-1 flex items-center justify-center text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
              aria-label="Cart"
            >
              <svg
                role="presentation"
                strokeWidth="2"
                focusable="false"
                width="22"
                height="22"
                className="icon icon-cart"
                viewBox="0 0 22 22"
              >
                <path
                  d="M11 7H3.577A2 2 0 0 0 1.64 9.497l2.051 8A2 2 0 0 0 5.63 19H16.37a2 2 0 0 0 1.937-1.503l2.052-8A2 2 0 0 0 18.422 7H11Zm0 0V1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#c8dae8] text-[#24201f] text-[10px] font-semibold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
