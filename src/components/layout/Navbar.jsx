import { Link, useLocation } from 'react-router-dom'
import useCartStore from '../../store/cartStore'
import useUIStore from '../../store/uiStore'

const Navbar = () => {
  const location = useLocation()
  const { items, openCart } = useCartStore()
  const { openSearch, openMobileMenu } = useUIStore()
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/shop', label: 'Shop' },
    { href: '/contact', label: 'Contact Us' },
  ]

  return (
    <header className="sticky top-0 z-30 bg-bluum-bg/95 backdrop-blur-md border-b border-bluum-border">
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">
        {/* Mobile menu button */}
        <button
          onClick={openMobileMenu}
          className="lg:hidden p-2 -ml-2 text-bluum-text hover:text-bluum-text-secondary transition-colors"
          aria-label="Open menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <span className="text-[28px] font-semibold tracking-tight text-bluum-text" style={{ fontFamily: 'Inter, sans-serif' }}>
            bl<span className="inline-block" style={{ transform: 'scaleY(1.1)' }}>uu</span>m
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-[15px] font-medium transition-colors duration-200 ${
                location.pathname === link.href
                  ? 'text-bluum-text'
                  : 'text-bluum-text-secondary hover:text-bluum-text'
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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>

          {/* Account */}
          <Link
            to="/account/login"
            className="p-2.5 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
            aria-label="Account"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          {/* Cart */}
          <button
            onClick={openCart}
            className="relative p-2.5 text-bluum-text hover:text-bluum-text-secondary transition-colors rounded-full hover:bg-bluum-bg-alt"
            aria-label="Cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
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
  )
}

export default Navbar
