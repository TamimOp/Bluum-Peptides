import { useParams, Link } from 'react-router-dom'
import { formatPrice } from '../../lib/utils'

const OrderDetail = () => {
  const { id } = useParams()

  // Mock order data
  const order = {
    id,
    orderNumber: `BLM-${id}`,
    date: '2024-05-15',
    status: 'Delivered',
    shippingAddress: { name: 'Research User', address: '123 Lab Street', city: 'Austin', state: 'TX', zip: '78701' },
    items: [
      { title: 'BPC-157', variant: '5mg', quantity: 1, price: '40.00', image: 'https://placehold.co/100x100/F0EFEB/24201F?text=BPC' },
      { title: 'TB-500', variant: '10mg', quantity: 1, price: '75.00', image: 'https://placehold.co/100x100/F0EFEB/24201F?text=TB' },
    ],
    subtotal: '115.00',
    shipping: '0.00',
    total: '115.00',
    trackingNumber: '9400111899223456789012',
  }

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[800px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <Link to="/account" className="inline-flex items-center gap-1.5 text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors mb-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m15 18-6-6 6-6" /></svg>
          Back to Account
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-heading-2 text-bluum-text">Order #{order.orderNumber}</h1>
            <p className="text-sm text-bluum-text-secondary mt-1">{new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <span className="bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full">{order.status}</span>
        </div>

        {/* Items */}
        <div className="bg-bluum-bg-alt rounded-bluum-lg p-6 mb-6">
          <h3 className="text-sm font-semibold text-bluum-text mb-4">Items</h3>
          <div className="space-y-4">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg bg-white" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-bluum-text">{item.title}</p>
                  <p className="text-xs text-bluum-text-secondary">{item.variant} × {item.quantity}</p>
                </div>
                <p className="text-sm font-medium text-bluum-text">{formatPrice(item.price)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping */}
          <div className="bg-bluum-bg-alt rounded-bluum-lg p-6">
            <h3 className="text-sm font-semibold text-bluum-text mb-3">Shipping Address</h3>
            <div className="text-sm text-bluum-text-secondary space-y-0.5">
              <p>{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
            </div>
            {order.trackingNumber && (
              <div className="mt-4 pt-3 border-t border-bluum-border">
                <p className="text-xs text-bluum-text-muted">Tracking Number</p>
                <p className="text-sm font-medium text-bluum-text mt-0.5">{order.trackingNumber}</p>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="bg-bluum-bg-alt rounded-bluum-lg p-6">
            <h3 className="text-sm font-semibold text-bluum-text mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-bluum-text-secondary">Subtotal</span><span className="text-bluum-text">{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-bluum-text-secondary">Shipping</span><span className="text-bluum-text">{parseFloat(order.shipping) === 0 ? 'FREE' : formatPrice(order.shipping)}</span></div>
              <div className="flex justify-between pt-2 border-t border-bluum-border font-semibold"><span className="text-bluum-text">Total</span><span className="text-bluum-text">{formatPrice(order.total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
