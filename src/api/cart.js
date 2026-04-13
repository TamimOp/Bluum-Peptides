// Cart API — currently using local state, ready for Shopify Storefront API

// Mock cart operations — replace with Shopify cartCreate / cartLinesAdd mutations
export const createCart = async () => {
  return {
    id: `cart-${Date.now()}`,
    lines: [],
    cost: { subtotalAmount: { amount: '0.00', currencyCode: 'USD' } },
    totalQuantity: 0,
  }
}

export const addToCart = async (cartId, lines) => {
  // In production: use cartLinesAdd mutation
  console.log('Adding to cart:', { cartId, lines })
  return true
}

export const updateCartLine = async (cartId, lineId, quantity) => {
  console.log('Updating cart line:', { cartId, lineId, quantity })
  return true
}

export const removeFromCart = async (cartId, lineIds) => {
  console.log('Removing from cart:', { cartId, lineIds })
  return true
}
