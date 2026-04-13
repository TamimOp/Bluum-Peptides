import { Link } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import { formatPrice } from '../lib/utils'

const Cart = () => {
  const { items, removeItem, updateQuantity, getSubtotal, getFreeShippingProgress, getFreeShippingRemaining } = useCartStore()
  const subtotal = getSubtotal()
  const freeShippingRemaining = getFreeShippingRemaining()
  const freeShippingProgress = getFreeShippingProgress()

  return (
    <div className="min-h-screen bg-bluum-bg">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <h1 className="text-heading-1 text-bluum-text mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-bluum-text-muted mx-auto mb-5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="text-bluum-text-secondary mb-4">Your cart is empty</p>
            <Link to="/shop" className="inline-block px-8 py-3 rounded-bluum bg-bluum-text text-white font-medium text-sm hover:bg-bluum-accent-hover transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Free Shipping Bar */}
            <div className="mb-8 p-4 rounded-bluum-lg bg-bluum-bg-alt">
              {freeShippingRemaining > 0 ? (
                <>
                  <p className="text-sm text-bluum-text-secondary mb-2">
                    Add <strong className="text-bluum-text">{formatPrice(freeShippingRemaining)}</strong> more for free shipping
                  </p>
                  <div className="w-full h-2 bg-bluum-border rounded-full overflow-hidden">
                    <div className="h-full bg-bluum-text rounded-full transition-all duration-500" style={{ width: `${freeShippingProgress}%` }} />
                  </div>
                </>
              ) : (
                <p className="text-sm text-green-700 font-medium flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  You've unlocked free shipping!
                </p>
              )}
            </div>

            {/* Items */}
            <div className="space-y-4 mb-8">
              {items.map(item => (
                <div key={item.id} className="flex gap-5 p-5 rounded-bluum-lg bg-bluum-bg-alt/50 border border-bluum-border">
                  <Link to={`/products/${item.handle}`}>
                    <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-bluum bg-bluum-bg-alt flex-shrink-0" />
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <Link to={`/products/${item.handle}`} className="text-[15px] font-medium text-bluum-text hover:underline">
                          {item.title}
                        </Link>
                        <p className="text-xs text-bluum-text-secondary mt-0.5">{item.variantTitle}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-bluum-text-muted hover:text-red-500 transition-colors p-1">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-bluum-border rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center text-bluum-text-secondary hover:bg-bluum-bg-alt transition-colors text-sm">−</button>
                        <span className="w-10 h-9 flex items-center justify-center text-sm font-medium text-bluum-text">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center text-bluum-text-secondary hover:bg-bluum-bg-alt transition-colors text-sm">+</button>
                      </div>
                      <p className="text-[15px] font-semibold text-bluum-text">{formatPrice(parseFloat(item.price) * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t border-bluum-border pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-bluum-text-secondary">Subtotal</span>
                <span className="text-lg font-semibold text-bluum-text">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-bluum-text-muted mb-6">Shipping & taxes calculated at checkout.</p>
              <Link to="/checkout" className="block w-full py-4 rounded-bluum bg-bluum-text text-white text-center font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors">
                Proceed to Checkout
              </Link>
              <Link to="/shop" className="block w-full py-3 text-center text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors mt-2">
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart
