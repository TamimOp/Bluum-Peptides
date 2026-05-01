/**
 * Backend Server for WooCommerce Integration
 *
 * This file handles secure server-side WooCommerce REST API calls
 * Deploy to: Vercel, Heroku, AWS Lambda, or your own Node server
 *
 * Environment Variables (Backend Only - NEVER expose in frontend):
 * - WC_CONSUMER_KEY: From WooCommerce → Settings → Advanced → REST API
 * - WC_CONSUMER_SECRET: From WooCommerce → Settings → Advanced → REST API
 * - WP_BASE_URL: Your WordPress site URL (e.g., https://yourdomain.com)
 * - PORT: Server port (default 3001)
 */

import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import crypto from "crypto";

import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

const WC_CONSUMER_KEY = process.env.WC_CONSUMER_KEY;
const WC_CONSUMER_SECRET = process.env.WC_CONSUMER_SECRET;
const WP_BASE_URL = (process.env.WP_BASE_URL || "").replace(/\/$/, "");
const PORT = process.env.PORT || 3001;

// Validate required environment variables
if (!WC_CONSUMER_KEY || !WC_CONSUMER_SECRET || !WP_BASE_URL) {
  console.error("ERROR: Missing required environment variables:");
  console.error("- WC_CONSUMER_KEY");
  console.error("- WC_CONSUMER_SECRET");
  console.error("- WP_BASE_URL");
  process.exit(1);
}

console.log(`WooCommerce Backend initialized for: ${WP_BASE_URL}`);

/**
 * Generate OAuth 1.0a signature for WooCommerce REST API
 */
const generateOAuthSignature = (method, url, params = {}) => {
  const timestamp = Math.floor(Date.now() / 1000);
  const nonce = crypto.randomBytes(16).toString("hex");

  const oauthParams = {
    oauth_consumer_key: WC_CONSUMER_KEY,
    oauth_nonce: nonce,
    oauth_signature_method: "HMAC-SHA256",
    oauth_timestamp: timestamp,
    oauth_version: "1.0a",
  };

  const allParams = { ...params, ...oauthParams };
  const baseParams = Object.keys(allParams)
    .sort()
    .map(
      (key) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(allParams[key])}`,
    )
    .join("&");

  const baseString = `${method}&${encodeURIComponent(url)}&${encodeURIComponent(baseParams)}`;
  const signingKey = `${WC_CONSUMER_SECRET}&`;

  const signature = crypto
    .createHmac("sha256", signingKey)
    .update(baseString)
    .digest("base64");

  return {
    ...oauthParams,
    oauth_signature: signature,
  };
};

/**
 * POST /api/woocommerce/orders
 * Create a WooCommerce order from React checkout
 */
app.post("/api/woocommerce/orders", async (req, res) => {
  try {
    const orderData = req.body;

    console.log("Creating WooCommerce order with data:", orderData);

    // Build WooCommerce order payload
    const wcOrder = {
      customer_id: 0, // 0 for guest customers, or lookup existing customer
      status: "pending",
      billing: {
        first_name: orderData.billing.firstName,
        last_name: orderData.billing.lastName,
        address_1: orderData.billing.address1,
        address_2: orderData.billing.address2 || "",
        city: orderData.billing.city,
        state: orderData.billing.state,
        postcode: orderData.billing.postcode,
        country: orderData.billing.country || "US",
        email: orderData.billing.email,
        phone: orderData.billing.phone || "",
      },
      shipping: {
        first_name: orderData.shipping.firstName,
        last_name: orderData.shipping.lastName,
        address_1: orderData.shipping.address1,
        address_2: orderData.shipping.address2 || "",
        city: orderData.shipping.city,
        state: orderData.shipping.state,
        postcode: orderData.shipping.postcode,
        country: orderData.shipping.country || "US",
      },
      line_items: orderData.lineItems.map((item) => ({
        product_id: item.productId,
        variation_id: item.variationId || 0,
        quantity: item.quantity,
      })),
      shipping_lines: orderData.shippingLines.map((line) => ({
        method_id: line.method || "flat_rate",
        method_title: line.methodTitle || "Shipping",
        total: line.total.toString(),
      })),
      payment_method: orderData.paymentMethod || "gmpay",
      payment_method_title: orderData.paymentMethodTitle || "GmPay",
      set_paid: false, // Don't mark as paid until payment gateway confirms
    };

    // Call WooCommerce REST API
    const url = `${WP_BASE_URL}/wp-json/wc/v3/orders`;
    const oauthSignature = generateOAuthSignature("POST", url);

    const authHeader = `OAuth ${Object.entries(oauthSignature)
      .map(([key, value]) => `${key}="${encodeURIComponent(value)}"`)
      .join(", ")}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
        "User-Agent": "Bluum-Peptides-React/1.0",
      },
      body: JSON.stringify(wcOrder),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("WooCommerce API error:", error);
      return res.status(response.status).json({
        error: true,
        message: error.message || "Failed to create order in WooCommerce",
        details: error,
      });
    }

    const createdOrder = await response.json();

    console.log("Order created successfully:", createdOrder.id);

    // Return order details for redirect
    res.json({
      id: createdOrder.id,
      orderKey: createdOrder.order_key,
      status: createdOrder.status,
      total: createdOrder.total,
    });
  } catch (error) {
    console.error("Order creation exception:", error);
    res.status(500).json({
      error: true,
      message: "Server error during order creation",
      details: error.message,
    });
  }
});

/**
 * GET /api/woocommerce/orders/:orderId
 * Get order status (optional, for polling or webhook verification)
 */
app.get("/api/woocommerce/orders/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const url = `${WP_BASE_URL}/wp-json/wc/v3/orders/${orderId}`;
    const oauthSignature = generateOAuthSignature("GET", url);

    const authHeader = `OAuth ${Object.entries(oauthSignature)
      .map(([key, value]) => `${key}="${encodeURIComponent(value)}"`)
      .join(", ")}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: authHeader,
        "User-Agent": "Bluum-Peptides-React/1.0",
      },
    });

    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: true, message: "Order not found" });
    }

    const order = await response.json();
    res.json({
      id: order.id,
      status: order.status,
      total: order.total,
      paymentMethod: order.payment_method,
      dateCreated: order.date_created,
    });
  } catch (error) {
    console.error("Order fetch exception:", error);
    res.status(500).json({
      error: true,
      message: "Failed to fetch order status",
    });
  }
});

/**
 * Health check
 */
app.get("/health", (req, res) => {
  res.json({ status: "ok", wpBaseUrl: WP_BASE_URL });
});

/**
 * Test endpoint - Verify WordPress connectivity
 * GET /api/test/wordpress
 */
app.get("/api/test/wordpress", async (req, res) => {
  try {
    const url = `${WP_BASE_URL}/wp-json/wp/v2/posts?_fields=id,title&per_page=1`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: `WordPress API returned ${response.status}`,
        url: url,
      });
    }

    const data = await response.json();
    res.json({
      success: true,
      message: "WordPress is reachable",
      sampleData: data,
      wpBaseUrl: WP_BASE_URL,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to reach WordPress",
      error: error.message,
    });
  }
});

/**
 * Test endpoint - Verify WooCommerce OAuth credentials
 * GET /api/test/woocommerce
 */
app.get("/api/test/woocommerce", async (req, res) => {
  try {
    // First try: OAuth with v3 API (REST)
    const url = `${WP_BASE_URL}/wp-json/wc/v3/orders?per_page=1`;
    const oauthSignature = generateOAuthSignature("GET", url);

    const authHeader = `OAuth ${Object.entries(oauthSignature)
      .map(([key, value]) => `${key}="${encodeURIComponent(value)}"`)
      .join(", ")}`;

    console.log("Testing WooCommerce OAuth...");
    console.log(`URL: ${url}`);
    console.log(`Consumer Key: ${WC_CONSUMER_KEY.substring(0, 10)}...`);
    console.log(`OAuth Header Length: ${authHeader.length}`);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: authHeader,
        "User-Agent": "Bluum-Peptides-React/1.0",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();

      // Try second approach: Basic Auth
      console.log("OAuth failed, trying Basic Auth...");
      const basicAuth = Buffer.from(
        `${WC_CONSUMER_KEY}:${WC_CONSUMER_SECRET}`,
      ).toString("base64");

      const response2 = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Basic ${basicAuth}`,
          "User-Agent": "Bluum-Peptides-React/1.0",
        },
      });

      const errorData2 = await response2.json();

      return res.status(401).json({
        success: false,
        message: `WooCommerce API rejected credentials (${response.status})`,
        error: errorData,
        basicAuthAttempt: {
          status: response2.status,
          error: errorData2,
        },
        debugging: {
          url: url,
          keyPresent: !!WC_CONSUMER_KEY,
          secretPresent: !!WC_CONSUMER_SECRET,
          keyLength: WC_CONSUMER_KEY.length,
          secretLength: WC_CONSUMER_SECRET.length,
          authHeaderLength: authHeader.length,
          basicAuthHeaderLength: `Basic ${basicAuth}`.length,
          suggestions: [
            "1. Verify WC REST API credentials in WordPress admin",
            "2. Check if credentials have 'Read/Write' permissions",
            "3. Ensure API user is not disabled",
            "4. Try regenerating the credentials",
            "5. Verify HTTPS certificate is valid",
          ],
        },
      });
    }

    const data = await response.json();
    res.json({
      success: true,
      message: "WooCommerce OAuth credentials are valid",
      sampledOrders: data.length > 0 ? data.slice(0, 1) : [],
      credentials: {
        keyPresent: !!WC_CONSUMER_KEY,
        secretPresent: !!WC_CONSUMER_SECRET,
        wpBaseUrl: WP_BASE_URL,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to verify WooCommerce credentials",
      error: error.message,
      stack: error.stack,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Bluum WooCommerce Backend running on port ${PORT}`);
  console.log(`   WordPress Base URL: ${WP_BASE_URL}`);
  console.log(`   Test endpoints:`);
  console.log(`   - http://localhost:${PORT}/health`);
  console.log(`   - http://localhost:${PORT}/api/test/wordpress`);
  console.log(`   - http://localhost:${PORT}/api/test/woocommerce`);
});
