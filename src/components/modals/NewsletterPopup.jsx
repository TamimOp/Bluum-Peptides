import { useState, useEffect } from 'react'

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem('newsletterDismissed')
    if (!dismissed) {
      const timer = setTimeout(() => setIsOpen(true), 15000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    sessionStorage.setItem('newsletterDismissed', 'true')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setIsOpen(false)
      sessionStorage.setItem('newsletterDismissed', 'true')
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 animate-fade-in" onClick={handleClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-bluum-xl shadow-2xl max-w-[440px] w-full animate-scale-in overflow-hidden">
          <div className="relative px-8 pt-10 pb-8 text-center">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-bluum-text-muted hover:text-bluum-text transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {submitted ? (
              <div className="py-8">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-bluum-text mb-1">You're in!</h3>
                <p className="text-sm text-bluum-text-secondary">Check your inbox for updates.</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-bluum-text mb-2">Stay in the Loop</h3>
                <p className="text-sm text-bluum-text-secondary mb-6">
                  Get notified about new product releases, research updates, and exclusive offers.
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-4 py-3 rounded-bluum bg-bluum-bg-alt border border-bluum-border text-sm text-bluum-text placeholder-bluum-text-muted focus:outline-none focus:ring-2 focus:ring-bluum-text/20 transition"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
                <p className="text-[11px] text-bluum-text-muted mt-4">
                  No spam, unsubscribe anytime.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default NewsletterPopup
