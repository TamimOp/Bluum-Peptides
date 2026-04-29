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
    <header className="top-0 z-30 bg-bluum-bg/95 backdrop-blur-md">
      {/* Mobile nav (isolated) */}
      <nav className="lg:hidden max-w-[1400px] mx-auto px-[20px] py-[18px]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={openMobileMenu}
              className="tap-area w-[42px] h-[42px] text-bluum-text hover:text-bluum-text-secondary transition-colors flex items-center justify-center"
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

            <button
              onClick={openSearch}
              className="tap-area w-[42px] h-[42px] text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt flex items-center justify-center"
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
          </div>

          <Link
            to="/"
            className="justify-self-center w-[100px] flex-shrink-0 flex items-center"
          >
            <img
              src={bluumLogo}
              alt="Bluum"
              width="100"
              height="100"
              className="w-full h-auto"
            />
          </Link>

          <button
            onClick={openCart}
            className="tap-area relative justify-self-end w-[42px] h-[42px] text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt flex items-center justify-center"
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
              <span className="absolute -top-0.5 -right-0.5 bg-bluum-text text-white text-[10px] font-semibold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Desktop nav (isolated) */}
      <nav className="hidden lg:flex relative max-w-[1400px] mx-auto px-6 lg:px-10 items-center justify-between py-4 lg:py-[34px]">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src={bluumLogo} alt="Bluum" className="h-8 w-auto" />
        </Link>

        {/* Desktop Navigation (centered absolutely) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-8 pointer-events-none">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`pointer-events-auto text-[20px] font-medium transition-colors duration-200 ${
                location.pathname === link.href
                  ? "text-bluum-text"
                  : "text-bluum-text-secondary hover:text-bluum-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-1">
          {/* Search */}
          <button
            onClick={openSearch}
            className="p-2.5 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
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
            className="p-2.5 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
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
            className="relative p-2.5 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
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
              <span className="absolute -top-0.5 -right-0.5 bg-bluum-text text-white text-[10px] font-semibold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
