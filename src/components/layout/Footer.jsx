import { Link } from 'react-router-dom'
import { useState } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    alert(`Subscribed: ${email}`)
    setEmail('')
  }

  return (
    <footer className="bg-bluum-footer">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-[28px] font-semibold tracking-tight text-bluum-text">
                bl<span style={{ display: 'inline-block', transform: 'scaleY(1.1)' }}>uu</span>m
              </span>
            </Link>
            <p className="text-sm text-bluum-text-secondary leading-relaxed mb-4">
              Research-grade peptides, delivered. Lab-verified purity with third-party testing on every batch.
            </p>
            <p className="text-xs text-bluum-text-muted">
              All products are strictly for laboratory research use only. Not for human consumption.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-bluum-text mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/shop', label: 'Shop All' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/track', label: 'Track Order' },
              ].map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-bluum-text mb-4">Policies</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/policies/privacy', label: 'Privacy Policy' },
                { href: '/policies/terms', label: 'Terms of Service' },
                { href: '/policies/shipping', label: 'Shipping Policy' },
                { href: '/policies/refunds', label: 'Returns & Refunds' },
                { href: '/pages/waiver', label: 'Indemnity Waiver' },
                { href: '/pages/payment-policy', label: 'Payment Policy' },
              ].map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-bluum-text mb-4">Stay Updated</h4>
            <p className="text-sm text-bluum-text-secondary mb-4">Subscribe for the latest product releases and research updates.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-2.5 rounded-bluum bg-white/60 border border-black/10 text-sm text-bluum-text placeholder-bluum-text-muted focus:outline-none focus:ring-2 focus:ring-bluum-text/20 transition"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-bluum bg-bluum-text text-white text-sm font-medium hover:bg-bluum-accent-hover transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-bluum-text-muted">
            © {new Date().getFullYear()} Bluum Peptides. All rights reserved.
          </p>
          <p className="text-xs text-bluum-text-muted">
            For research use only. Not for human consumption.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
