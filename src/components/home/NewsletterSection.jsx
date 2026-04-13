import { useState } from 'react'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="py-20 lg:py-28 bg-bluum-bg-alt">
      <div className="max-w-[600px] mx-auto px-6 lg:px-10 text-center">
        <h2 className="text-heading-2 text-bluum-text mb-3">Stay Updated</h2>
        <p className="text-sm text-bluum-text-secondary mb-8">
          Subscribe to get notified about new product releases, research updates, and exclusive offers.
        </p>

        {submitted ? (
          <div className="bg-white rounded-bluum-lg p-6 animate-fade-in">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="text-sm font-medium text-bluum-text">Thank you for subscribing!</p>
            <p className="text-xs text-bluum-text-secondary mt-1">Check your inbox for a confirmation.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-[440px] mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-3.5 rounded-bluum bg-white border border-bluum-border text-sm text-bluum-text placeholder-bluum-text-muted focus:outline-none focus:ring-2 focus:ring-bluum-text/15 transition"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default NewsletterSection
