import { Link } from 'react-router-dom'
import useUIStore from '../../store/uiStore'

const MobileMenu = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/shop', label: 'Shop' },
    { href: '/contact', label: 'Contact Us' },
  ]

  if (!isMobileMenuOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
        onClick={closeMobileMenu}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-[300px] bg-bluum-bg z-50 shadow-2xl animate-slide-in-right flex flex-col"
        style={{ animation: 'slideInLeft 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-bluum-border">
          <span className="text-[24px] font-semibold tracking-tight text-bluum-text">
            bl<span style={{ display: 'inline-block', transform: 'scaleY(1.1)' }}>uu</span>m
          </span>
          <button
            onClick={closeMobileMenu}
            className="p-2 text-bluum-text-secondary hover:text-bluum-text transition-colors"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 py-6 px-6">
          <ul className="space-y-1">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={closeMobileMenu}
                  className="block py-3 text-lg font-medium text-bluum-text hover:text-bluum-text-secondary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-8 border-t border-bluum-border">
            <ul className="space-y-1">
              <li>
                <Link to="/account/login" onClick={closeMobileMenu} className="block py-2.5 text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors">
                  Login / Register
                </Link>
              </li>
              <li>
                <Link to="/track" onClick={closeMobileMenu} className="block py-2.5 text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={closeMobileMenu} className="block py-2.5 text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors">
                  Help & Support
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Bottom */}
        <div className="px-6 py-4 border-t border-bluum-border">
          <p className="text-[11px] text-bluum-text-muted leading-relaxed">
            All products are strictly for laboratory research use only. Not for human consumption.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideInLeft {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </>
  )
}

export default MobileMenu
