/**
 * WooCommerce Order API
 * Secure server-side integration (via backend proxy)
 * Frontend calls backend endpoint, which authenticates with WooCommerce REST API
 */

const BACKEND_API_URL =
  import.meta.env.VITE_BACKEND_API_URL || "http://localhost:3001";
const WP_BASE_URL =
  import.meta.env.VITE_WP_BASE_URL || "https://yourdomain.com";

/**
 * Create a WooCommerce order from frontend checkout data
 * Backend handles WC REST API authentication securely
 */
export const createWooCommerceOrder = async (orderData) => {
  try {
    const response = await fetch(`${BACKEND_API_URL}/api/woocommerce/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to create order");
    }

    return await response.json();
  } catch (error) {
    console.error("Order creation error:", error);
    throw error;
  }
};

/**
 * Get the secure payment URL for an order
 * Redirects customer to WooCommerce order-pay page
 */
export const getOrderPaymentUrl = (orderId) => {
  return `${WP_BASE_URL}/checkout/order-pay/${orderId}/?pay_for_order=true&key=PLACEHOLDER`;
};

/**
 * Verify order status (for webhook or polling)
 */
export const getOrderStatus = async (orderId) => {
  try {
    const response = await fetch(
      `${BACKEND_API_URL}/api/woocommerce/orders/${orderId}`,
      { method: "GET" },
    );

    if (!response.ok) {
      throw new Error("Failed to fetch order status");
    }

    return await response.json();
  } catch (error) {
    console.error("Order status error:", error);
    throw error;
  }
};

export default {
  createWooCommerceOrder,
  getOrderPaymentUrl,
  getOrderStatus,
};
