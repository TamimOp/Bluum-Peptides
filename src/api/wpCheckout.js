/**
 * WordPress / WooCommerce native checkout handoff.
 *
 * The React app does NOT create orders. It pushes the local cart into the
 * live WooCommerce session via the Store API and then sends the shopper to
 * the real WordPress checkout page, where every payment gateway configured
 * in WooCommerce is available exactly as on the WP site.
 *
 * Same-origin requirement: WooCommerce identifies the cart by a session
 * cookie. If the Store API call and the /checkout page live on different
 * origins, the cookie set during the API call is not sent on the redirect
 * and the shopper lands on an empty cart. Therefore:
 *
 *   - In dev, vite.config.js proxies /wp-json, /cart, /checkout, /wp-content
 *     etc. through the Vite origin so everything is same-origin.
 *   - In prod, deploy the React build behind a reverse proxy (or as part of
 *     the WP site) that routes the same paths to WordPress.
 *
 * For that reason all URLs below are RELATIVE (no VITE_WP_BASE_URL prefix).
 */

const STORE_API_BASE = "/wp-json/wc/store/v1";
// In production this should be "/checkout" (the real WP page).
// In dev it points at the Vite proxy alias defined in vite.config.js so the
// React router never intercepts it.
const WP_CHECKOUT_PATH =
  import.meta.env.VITE_WP_CHECKOUT_PATH ||
  (import.meta.env.PROD ? "/checkout" : "/wp-handoff-checkout");

// Rolling credentials from the Store API. Both headers are returned on
// every response and must be echoed on the next write request.
const credentials = { nonce: "", cartToken: "" };

const captureCredentials = (response) => {
  const nonce = response.headers.get("Nonce");
  const cartToken = response.headers.get("Cart-Token");
  if (nonce) credentials.nonce = nonce;
  if (cartToken) credentials.cartToken = cartToken;
};

const buildVariationPayload = (selectedOptions = []) =>
  selectedOptions
    .filter((option) => option && option.name && option.value)
    .map((option) => ({
      attribute: option.name,
      value: option.value,
    }));

const storeFetch = async (path, init = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(init.headers || {}),
  };
  if (credentials.nonce) headers["Nonce"] = credentials.nonce;
  if (credentials.cartToken) headers["Cart-Token"] = credentials.cartToken;

  const response = await fetch(`${STORE_API_BASE}${path}`, {
    credentials: "include",
    ...init,
    headers,
  });
  captureCredentials(response);

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Store API ${init.method || "GET"} ${path} failed (${response.status}): ${text}`,
    );
  }
  return response.json();
};

// A GET to /cart bootstraps the session: WooCommerce sets the session
// cookie and returns the initial Nonce + Cart-Token we need for writes.
const primeStoreSession = async () => {
  await storeFetch("/cart", { method: "GET" });
};

const isVariationLine = (item) =>
  Array.isArray(item.selectedOptions) && item.selectedOptions.length > 0;

const addLineToWooCart = async (item) => {
  // Variable products: parent product id + variation attributes.
  // Simple products: product id only.
  const variation = isVariationLine(item)
    ? buildVariationPayload(item.selectedOptions)
    : [];

  const body = {
    id: parseInt(item.productId, 10),
    quantity: parseInt(item.quantity, 10) || 1,
    ...(variation.length > 0 ? { variation } : {}),
  };

  await storeFetch("/cart/add-item", {
    method: "POST",
    body: JSON.stringify(body),
  });
};

const clearWooCart = async () => {
  await storeFetch("/cart/items", { method: "DELETE" });
};

/**
 * Push the React cart into WooCommerce and redirect to the real WP checkout.
 * Throws on Store API failure so the caller can surface a clear error.
 */
export const handoffToWooCheckout = async (items) => {
  if (!items || items.length === 0) {
    throw new Error("Cart is empty");
  }

  // Bootstraps the WC session and gives us the initial Nonce + Cart-Token
  // required by every subsequent write request.
  await primeStoreSession();

  // Replace the WP cart contents with the React cart contents.
  await clearWooCart();
  for (const item of items) {
    await addLineToWooCart(item);
  }

  window.location.href = WP_CHECKOUT_PATH;
};

export default { handoffToWooCheckout };
