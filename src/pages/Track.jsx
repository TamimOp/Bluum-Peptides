import { useState } from 'react'

const Track = () => {
  const [orderNumber, setOrderNumber] = useState('')
  const [email, setEmail] = useState('')
  const [searched, setSearched] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSearched(true)
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <section className="bg-bluum-bg-alt py-20 lg:py-28">
        <div className="max-w-[500px] mx-auto px-6 lg:px-10 text-center">
          <h1 className="text-heading-1 text-bluum-text mb-4">Track Your Order</h1>
          <p className="text-sm text-bluum-text-secondary">
            Enter your order number and email to track your shipment.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[450px] mx-auto px-6 lg:px-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Order Number</label>
              <input
                value={orderNumber}
                onChange={e => setOrderNumber(e.target.value)}
                placeholder="e.g. BLM-1001"
                required
                className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-bluum-text mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-bluum border border-bluum-border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-bluum-text/15"
              />
            </div>
            <button type="submit" className="w-full py-3.5 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors">
              Track Order
            </button>
          </form>

          {searched && (
            <div className="mt-8 p-6 rounded-bluum-lg bg-bluum-bg-alt text-center animate-fade-in">
              <p className="text-sm text-bluum-text-secondary">
                No tracking information found for this order. Please verify your order number and try again, or contact our support team.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Track
