// Cart API mock operations for development.
export const createCart = async () => {
  return {
    id: `cart-${Date.now()}`,
    lines: [],
    cost: { subtotalAmount: { amount: "0.00", currencyCode: "USD" } },
    totalQuantity: 0,
  };
};

export const addToCart = async (cartId, lines) => {
  console.log("Adding to cart:", { cartId, lines });
  return true;
};

export const updateCartLine = async (cartId, lineId, quantity) => {
  console.log("Updating cart line:", { cartId, lineId, quantity });
  return true;
};

export const removeFromCart = async (cartId, lineIds) => {
  console.log("Removing from cart:", { cartId, lineIds });
  return true;
};
