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
    <header className="sticky top-0 z-30 bg-bluum-bg/95 backdrop-blur-md border-b border-bluum-border">
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">
        {/* Mobile menu button */}
        <button
          onClick={openMobileMenu}
          className="lg:hidden p-2 -ml-2 text-bluum-text hover:text-bluum-text-secondary transition-colors"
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

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src={bluumLogo} alt="Bluum" className="h-8 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-[20px] font-medium transition-colors duration-200 ${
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
