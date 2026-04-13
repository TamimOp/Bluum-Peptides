import { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen">
      <section className="bg-bluum-bg-alt py-20 lg:py-28">
        <div className="max-w-[600px] mx-auto px-6 lg:px-10 text-center">
          <h1 className="text-heading-1 text-bluum-text mb-4">Contact Us</h1>
          <p className="text-sm text-bluum-text-secondary">
            Have a question? We're here to help. Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[600px] mx-auto px-6 lg:px-10">
          {submitted ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="text-heading-3 text-bluum-text mb-2">Message Sent!</h2>
              <p className="text-sm text-bluum-text-secondary">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-bluum-text mb-1.5">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bluum-text mb-1.5">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-bluum-text mb-1.5">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15" />
              </div>
              <div>
                <label className="block text-sm font-medium text-bluum-text mb-1.5">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={6} required className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15 resize-none" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors">
                Send Message
              </button>
            </form>
          )}

          <div className="mt-12 pt-8 border-t border-bluum-border">
            <h3 className="text-sm font-semibold text-bluum-text mb-4">Other ways to reach us</h3>
            <div className="space-y-3">
              <p className="text-sm text-bluum-text-secondary">📧 support@bluumpeptides.com</p>
              <p className="text-sm text-bluum-text-secondary">📍 United States</p>
              <p className="text-sm text-bluum-text-secondary">⏰ Mon–Fri, 9am–5pm EST</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
