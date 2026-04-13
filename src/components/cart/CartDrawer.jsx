import { Link } from 'react-router-dom'
import useCartStore from '../../store/cartStore'
import { formatPrice } from '../../lib/utils'

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getFreeShippingProgress, getFreeShippingRemaining } = useCartStore()
  
  const subtotal = getSubtotal()
  const freeShippingProgress = getFreeShippingProgress()
  const freeShippingRemaining = getFreeShippingRemaining()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in" onClick={closeCart} />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-[420px] bg-bluum-bg z-50 shadow-2xl animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-bluum-border flex-shrink-0">
          <h2 className="text-lg font-semibold text-bluum-text">
            Cart ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button onClick={closeCart} className="p-2 text-bluum-text-secondary hover:text-bluum-text transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-3 bg-bluum-bg-alt/50 border-b border-bluum-border flex-shrink-0">
          {freeShippingRemaining > 0 ? (
            <>
              <p className="text-xs text-bluum-text-secondary mb-2">
                Add <strong className="text-bluum-text">{formatPrice(freeShippingRemaining)}</strong> more for free shipping
              </p>
              <div className="w-full h-1.5 bg-bluum-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-bluum-text rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </>
          ) : (
            <p className="text-xs text-green-700 font-medium flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              You've unlocked free shipping!
            </p>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-bluum-text-muted mb-4">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <p className="text-bluum-text-secondary text-sm mb-4">Your cart is empty</p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="px-6 py-2.5 rounded-bluum bg-bluum-text text-white text-sm font-medium hover:bg-bluum-accent-hover transition-colors"
              >
                Shop Peptides
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 p-3 rounded-bluum-lg bg-bluum-bg-alt/30">
                  <Link to={`/products/${item.handle}`} onClick={closeCart}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-bluum bg-bluum-bg-alt flex-shrink-0"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.handle}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-bluum-text hover:underline truncate block"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-bluum-text-secondary mt-0.5">{item.variantTitle}</p>
                    <p className="text-sm font-medium text-bluum-text mt-1">{formatPrice(item.price)}</p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-bluum-border rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-bluum-text-secondary hover:text-bluum-text hover:bg-bluum-bg-alt transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-sm font-medium text-bluum-text">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-bluum-text-secondary hover:text-bluum-text hover:bg-bluum-bg-alt transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-bluum-text-muted hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-bluum-border px-6 py-5 flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-bluum-text-secondary">Subtotal</span>
              <span className="text-lg font-semibold text-bluum-text">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-bluum-text-muted mb-4">Shipping & taxes calculated at checkout.</p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="block w-full py-3.5 rounded-bluum bg-bluum-text text-white text-center font-medium text-[15px] hover:bg-bluum-accent-hover transition-colors"
            >
              Checkout
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className="block w-full py-2.5 text-center text-sm text-bluum-text-secondary hover:text-bluum-text transition-colors mt-2"
            >
              View Cart
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default CartDrawer
