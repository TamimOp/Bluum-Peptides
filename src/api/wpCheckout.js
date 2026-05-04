/**
 * WordPress / WooCommerce native checkout handoff.
 *
 * The React app does NOT create orders. Instead it pushes the local cart
 * into the live WooCommerce session via the Store API and then sends the
 * shopper to the real WordPress checkout page, where every payment gateway
 * configured in WooCommerce will be available exactly as it is on the WP site.
 *
 * Two strategies, in order:
 *   1. Store API   — POST /wp-json/wc/store/v1/cart/add-item for each line,
 *                    then redirect to <WP>/checkout.
 *   2. Permalink   — fall back to <WP>/cart/?add-to-cart=ID&quantity=N
 *                    chained URLs. Works without CORS but only handles one
 *                    line at a time.
 *
 * Same-origin (React served from the WP domain or behind a reverse proxy)
 * is required for strategy 1 because WooCommerce relies on its session
 * cookies. In dev, Vite proxies /wp-json so the Store API works locally
 * but the redirect target lives on a different origin — see README.
 */

const WP_BASE_URL = (
  import.meta.env.VITE_WP_BASE_URL || ""
).replace(/\/$/, "");

const STORE_API_BASE = (() => {
  const configured = import.meta.env.VITE_WC_STORE_API_BASE || "";
  if (!configured) return `${WP_BASE_URL}/wp-json/wc/store/v1`;
  if (/^https?:\/\//i.test(configured)) return configured.replace(/\/$/, "");
  return `${WP_BASE_URL}${configured.startsWith("/") ? "" : "/"}${configured}`.replace(/\/$/, "");
})();

const CART_TOKEN_STORAGE_KEY = "bluum_wc_cart_token";

const readCartToken = () => {
  try {
    return sessionStorage.getItem(CART_TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
};

const writeCartToken = (token) => {
  if (!token) return;
  try {
    sessionStorage.setItem(CART_TOKEN_STORAGE_KEY, token);
  } catch {
    // ignore storage errors
  }
};

const buildHeaders = () => {
  const headers = { "Content-Type": "application/json" };
  const token = readCartToken();
  if (token) headers["Cart-Token"] = token;
  return headers;
};

const captureCartToken = (response) => {
  const token = response.headers.get("Cart-Token");
  if (token) writeCartToken(token);
};

const storeApiFetch = async (path, init = {}) => {
  const response = await fetch(`${STORE_API_BASE}${path}`, {
    credentials: "include",
    ...init,
    headers: { ...buildHeaders(), ...(init.headers || {}) },
  });
  captureCartToken(response);
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Store API ${init.method || "GET"} ${path} failed: ${response.status} ${text}`,
    );
  }
  return response.json();
};

const clearWooCart = async () => {
  await storeApiFetch("/cart/items", { method: "DELETE" });
};

const addLineToWooCart = async (item) => {
  // For variable products WooCommerce expects the variation id as `id` and
  // the parent product id is implicit. For simple products, productId is
  // the only id available. Prefer the variant id when it actually points
  // to a real variation post (numeric); otherwise use the product id.
  const idCandidate = item.variantId && /^\d+$/.test(String(item.variantId))
    ? item.variantId
    : item.productId;

  const body = {
    id: parseInt(idCandidate, 10),
    quantity: item.quantity,
  };

  await storeApiFetch("/cart/add-item", {
    method: "POST",
    body: JSON.stringify(body),
  });
};

const redirectViaPermalink = (items) => {
  // WooCommerce permalink fallback: only supports a single product per URL,
  // so we chain by adding the first item now and queueing the rest via
  // sessionStorage (the WP cart page will accept further ?add-to-cart visits
  // but a single redirect carries only the first). When more than one line
  // exists, this simply lands the shopper on the WP cart with the first
  // item — they can adjust quantities on the WP side. This is a degraded
  // path for setups where the Store API call cannot succeed.
  const first = items[0];
  if (!first) {
    window.location.href = `${WP_BASE_URL}/cart`;
    return;
  }
  const id = parseInt(first.variantId || first.productId, 10);
  window.location.href = `${WP_BASE_URL}/cart/?add-to-cart=${id}&quantity=${first.quantity}`;
};

/**
 * Push the React cart into WooCommerce and redirect to the real WP checkout.
 * Throws if the Store API path fails AND the permalink fallback is not
 * acceptable (caller decides whether to surface the error).
 */
export const handoffToWooCheckout = async (items) => {
  if (!WP_BASE_URL) {
    throw new Error("VITE_WP_BASE_URL is not configured");
  }
  if (!items || items.length === 0) {
    throw new Error("Cart is empty");
  }

  try {
    await clearWooCart();
    for (const item of items) {
      await addLineToWooCart(item);
    }
    window.location.href = `${WP_BASE_URL}/checkout`;
  } catch (error) {
    console.warn(
      "Store API handoff failed, falling back to permalink redirect.",
      error,
    );
    redirectViaPermalink(items);
  }
};

export default { handoffToWooCheckout };
