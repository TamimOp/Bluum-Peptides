import { useQuery } from "@tanstack/react-query";

const WOOCOMMERCE_STORE_API_BASE = (
  import.meta.env.VITE_WC_STORE_API_BASE || ""
).replace(/\/$/, "");
const WORDPRESS_REST_BASE = (import.meta.env.VITE_WP_REST_BASE || "").replace(
  /\/$/,
  "",
);

const htmlToPlain = (html = "") =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const extractAboutAndSpecsFromHtml = (descriptionHtml = "") => {
  if (!descriptionHtml || typeof DOMParser === "undefined") {
    return { aboutHtml: descriptionHtml, specs: null };
  }

  try {
    const doc = new DOMParser().parseFromString(descriptionHtml, "text/html");

    const specsEntries = [];
    doc.querySelectorAll("table tr").forEach((row) => {
      const key = row.querySelector("th")?.textContent?.trim();
      const value = row
        .querySelector("td")
        ?.textContent?.replace(/\s+/g, " ")
        .trim();

      if (key && value) {
        specsEntries.push([key, value]);
      }
    });

    const specs =
      specsEntries.length > 0 ? Object.fromEntries(specsEntries) : null;

    doc.querySelectorAll("table").forEach((node) => node.remove());
    doc.querySelectorAll("h1, h2").forEach((node) => node.remove());

    const aboutParts = [];
    doc.querySelectorAll("p").forEach((p) => {
      const content = p.innerHTML?.trim();
      if (content) {
        aboutParts.push(`<p>${content}</p>`);
      }
    });

    const aboutHtml = aboutParts.join("");

    return {
      aboutHtml: aboutHtml || descriptionHtml,
      specs,
    };
  } catch {
    return { aboutHtml: descriptionHtml, specs: null };
  }
};

const centsToAmountString = (cents = "0", currencyMinorUnit = 2) => {
  const divisor = Math.pow(10, currencyMinorUnit);
  const amount = Number(cents || 0) / divisor;
  return amount.toFixed(currencyMinorUnit);
};

const normalizeStoreProduct = (product) => {
  const content = product.description || "";
  const extracted = extractAboutAndSpecsFromHtml(content);
  const minPrice = centsToAmountString(
    product?.prices?.price,
    product?.prices?.currency_minor_unit,
  );
  const maxPrice = centsToAmountString(
    product?.prices?.price_range?.max_amount || product?.prices?.price,
    product?.prices?.currency_minor_unit,
  );
  const compareAtMinPrice = product?.prices?.regular_price
    ? centsToAmountString(
        product.prices.regular_price,
        product?.prices?.currency_minor_unit,
      )
    : null;

  const currencyCode = product?.prices?.currency_code || "USD";
  const isInStock =
    typeof product?.is_in_stock === "boolean"
      ? product.is_in_stock
      : product?.stock_status === "instock";

  return {
    id: String(product.id),
    handle: product.slug,
    title: product.name,
    description: htmlToPlain(
      product.short_description || product.description || "",
    ),
    descriptionHtml: extracted.aboutHtml,
    vendor: "Bluum Peptides",
    productType: product.categories?.[0]?.name || "Product",
    tags: (product.tags || []).map((tag) => (tag.name || "").toLowerCase()),
    availableForSale: isInStock,
    priceRange: {
      minVariantPrice: { amount: minPrice, currencyCode },
      maxVariantPrice: { amount: maxPrice, currencyCode },
    },
    compareAtPriceRange: {
      minVariantPrice: compareAtMinPrice
        ? { amount: compareAtMinPrice, currencyCode }
        : null,
      maxVariantPrice: compareAtMinPrice
        ? { amount: compareAtMinPrice, currencyCode }
        : null,
    },
    images: (product.images || []).map((image) => ({
      url: image.src,
      altText: image.alt || product.name,
      width: image.thumbnail ? undefined : image.width,
      height: image.thumbnail ? undefined : image.height,
    })),
    variants: [
      {
        id: `${product.id}-default`,
        title: product.prices?.price_range?.max_amount
          ? "Default"
          : product.name,
        price: { amount: minPrice, currencyCode },
        compareAtPrice: compareAtMinPrice
          ? { amount: compareAtMinPrice, currencyCode }
          : null,
        availableForSale: isInStock,
        quantityAvailable: isInStock ? 999 : 0,
        selectedOptions: [],
      },
    ],
    specs: extracted.specs,
    coa: null,
    customFields: {},
  };
};

const extractProductExtras = (productExtra) => {
  const acfData =
    productExtra?.acf && typeof productExtra.acf === "object"
      ? productExtra.acf
      : {};
  const metaData =
    productExtra?.meta && typeof productExtra.meta === "object"
      ? productExtra.meta
      : {};
  const combined = { ...metaData, ...acfData };

  return {
    specs:
      combined.specs && typeof combined.specs === "object"
        ? combined.specs
        : null,
    coa: combined.coa && typeof combined.coa === "object" ? combined.coa : null,
    customFields: combined,
  };
};

const fetchStoreProducts = async () => {
  if (!WOOCOMMERCE_STORE_API_BASE) return [];

  const response = await fetch(
    `${WOOCOMMERCE_STORE_API_BASE}/products?per_page=100&orderby=date&order=desc`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch WooCommerce products");
  }
  const data = await response.json();
  return Array.isArray(data) ? data.map(normalizeStoreProduct) : [];
};

const fetchWordPressProductExtrasBySlug = async (slug) => {
  if (!WORDPRESS_REST_BASE || !slug) return null;

  const response = await fetch(
    `${WORDPRESS_REST_BASE}/product?slug=${encodeURIComponent(slug)}`,
  );
  if (!response.ok) return null;

  const data = await response.json();
  if (!Array.isArray(data) || data.length === 0) return null;
  return extractProductExtras(data[0]);
};

const shouldUseWooSource = () => Boolean(WOOCOMMERCE_STORE_API_BASE);

export const fetchAllProducts = async () => {
  if (!shouldUseWooSource()) return [];

  try {
    const wooProducts = await fetchStoreProducts();
    return wooProducts;
  } catch (error) {
    console.error("Failed to fetch WooCommerce products", error);
    return [];
  }
};

export const fetchProductBySlug = async (slug) => {
  if (!shouldUseWooSource()) return null;

  try {
    const response = await fetch(
      `${WOOCOMMERCE_STORE_API_BASE}/products?slug=${encodeURIComponent(slug)}`,
    );
    if (!response.ok) return null;

    const data = await response.json();
    const baseProduct =
      Array.isArray(data) && data[0] ? normalizeStoreProduct(data[0]) : null;
    if (!baseProduct) return null;

    const extras = await fetchWordPressProductExtrasBySlug(slug);
    if (!extras) return baseProduct;

    return {
      ...baseProduct,
      specs: extras.specs || baseProduct.specs,
      coa: extras.coa || baseProduct.coa,
      customFields: extras.customFields,
    };
  } catch (error) {
    console.error("Failed to fetch WooCommerce product", error);
    return null;
  }
};

export const useProductsQuery = () => {
  return useQuery({
    queryKey: ["products", shouldUseWooSource() ? "woo" : "mock"],
    queryFn: fetchAllProducts,
  });
};

export const useFeaturedProductsQuery = (limit = 10) => {
  return useQuery({
    queryKey: [
      "featured-products",
      shouldUseWooSource() ? "woo" : "mock",
      limit,
    ],
    queryFn: async () => {
      if (!shouldUseWooSource()) return [];
      const all = await fetchAllProducts();
      return all.filter((p) => p.availableForSale).slice(0, limit);
    },
  });
};

export const useProductBySlugQuery = (slug) => {
  return useQuery({
    queryKey: ["product", slug, shouldUseWooSource() ? "woo" : "mock"],
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
  });
};

export const useSearchProductsQuery = (query) => {
  return useQuery({
    queryKey: ["search-products", query, shouldUseWooSource() ? "woo" : "mock"],
    queryFn: async () => {
      if (!query) return [];
      if (!shouldUseWooSource()) return [];

      try {
        const response = await fetch(
          `${WOOCOMMERCE_STORE_API_BASE}/products?search=${encodeURIComponent(query)}&per_page=50`,
        );
        if (!response.ok) return [];

        const data = await response.json();
        return Array.isArray(data) ? data.map(normalizeStoreProduct) : [];
      } catch (error) {
        console.error("Failed to search WooCommerce products", error);
        return [];
      }
    },
    enabled: Boolean(query),
  });
};
