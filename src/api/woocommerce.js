import { useQuery } from "@tanstack/react-query";

const WOOCOMMERCE_STORE_API_BASE = (
  import.meta.env.VITE_WC_STORE_API_BASE || ""
).replace(/\/$/, "");
const WORDPRESS_REST_BASE = (
  import.meta.env.VITE_WP_REST_BASE || "/wp-json/wp/v2"
).replace(/\/$/, "");

const DEFAULT_FETCH_TIMEOUT_MS = 15000;
const EXTRAS_FETCH_TIMEOUT_MS = 2500;
const EAGER_EXTRAS_WAIT_MS = 900;

const getWordPressRestBases = () => {
  const bases = new Set();

  if (WORDPRESS_REST_BASE) {
    bases.add(WORDPRESS_REST_BASE);
  }

  bases.add("/wp-json/wp/v2");

  if (WOOCOMMERCE_STORE_API_BASE) {
    try {
      const origin = new URL(WOOCOMMERCE_STORE_API_BASE).origin;
      bases.add(`${origin}/wp-json/wp/v2`);
    } catch {
      // Ignore invalid URL parse and continue with other bases.
    }
  }

  return Array.from(bases);
};

const fetchJsonWithTimeout = async (
  url,
  timeoutMs = DEFAULT_FETCH_TIMEOUT_MS,
) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const htmlToPlain = (html = "") =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const valueToText = (value) => {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    return value
      .map((item) => valueToText(item))
      .filter(Boolean)
      .join(" / ")
      .trim();
  }
  if (typeof value === "object") {
    if (typeof value.rendered === "string") {
      return value.rendered.trim();
    }
  }
  return "";
};

const pickFirstField = (source, keys = []) => {
  if (!source || typeof source !== "object") return "";

  for (const key of keys) {
    const text = valueToText(source[key]);
    if (text) return text;
  }

  return "";
};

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

  const directData =
    productExtra && typeof productExtra === "object"
      ? Object.fromEntries(
          Object.entries(productExtra).filter(
            ([key]) =>
              ![
                "acf",
                "meta",
                "id",
                "slug",
                "title",
                "content",
                "excerpt",
                "guid",
                "_links",
              ].includes(key),
          ),
        )
      : {};

  const combined = { ...directData, ...metaData, ...acfData };

  const groupedMeta =
    combined.product_meta_feature ||
    combined.productMetaFeature ||
    combined.product_meta ||
    combined.meta_feature ||
    {};

  const metaFeatureSource =
    groupedMeta && typeof groupedMeta === "object"
      ? { ...combined, ...groupedMeta }
      : combined;

  const batchNumber = pickFirstField(metaFeatureSource, [
    "batch",
    "batch_number",
    "batch_no",
    "batchnumber",
  ]);
  const reportNumber = pickFirstField(metaFeatureSource, [
    "report",
    "report_number",
    "report_no",
    "reportnumber",
  ]);
  const purity = pickFirstField(metaFeatureSource, [
    "tested_at",
    "tested",
    "purity",
    "purity_tested",
    "test_result",
  ]);

  const derivedCoa =
    batchNumber || reportNumber || purity
      ? {
          batchNumber,
          reportNumber,
          purity,
        }
      : null;

  const existingCoa =
    combined.coa && typeof combined.coa === "object" ? combined.coa : null;

  const normalizedCoa = existingCoa
    ? {
        ...existingCoa,
        batchNumber:
          valueToText(existingCoa.batchNumber) ||
          valueToText(existingCoa.batch) ||
          batchNumber,
        reportNumber:
          valueToText(existingCoa.reportNumber) ||
          valueToText(existingCoa.report) ||
          reportNumber,
        purity:
          valueToText(existingCoa.purity) ||
          valueToText(existingCoa.testedAt) ||
          purity,
      }
    : derivedCoa;

  return {
    specs:
      combined.specs && typeof combined.specs === "object"
        ? combined.specs
        : null,
    coa: normalizedCoa,
    customFields: combined,
  };
};

const fetchStoreProducts = async () => {
  if (!WOOCOMMERCE_STORE_API_BASE) return [];

  const response = await fetchJsonWithTimeout(
    `${WOOCOMMERCE_STORE_API_BASE}/products?per_page=100&orderby=date&order=desc`,
    DEFAULT_FETCH_TIMEOUT_MS,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch WooCommerce products");
  }
  const data = await response.json();
  return Array.isArray(data) ? data.map(normalizeStoreProduct) : [];
};

const fetchWordPressProductExtrasBySlug = async (slug) => {
  if (!slug) return null;

  const slugEndpoints = ["product", "products"];
  const restBases = getWordPressRestBases();

  for (const base of restBases) {
    for (const endpoint of slugEndpoints) {
      try {
        const response = await fetchJsonWithTimeout(
          `${base}/${endpoint}?slug=${encodeURIComponent(slug)}`,
          EXTRAS_FETCH_TIMEOUT_MS,
        );
        if (!response.ok) continue;

        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          return extractProductExtras(data[0]);
        }
      } catch {
        continue;
      }
    }
  }

  return null;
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
    const extrasPromise = fetchWordPressProductExtrasBySlug(slug);

    const response = await fetchJsonWithTimeout(
      `${WOOCOMMERCE_STORE_API_BASE}/products?slug=${encodeURIComponent(slug)}`,
      DEFAULT_FETCH_TIMEOUT_MS,
    );
    if (!response.ok) return null;

    const data = await response.json();
    const baseProduct =
      Array.isArray(data) && data[0] ? normalizeStoreProduct(data[0]) : null;
    if (!baseProduct) return null;

    const eagerExtras = await Promise.race([
      extrasPromise,
      wait(EAGER_EXTRAS_WAIT_MS).then(() => null),
    ]);

    if (!eagerExtras) {
      return baseProduct;
    }

    return {
      ...baseProduct,
      specs: eagerExtras.specs || baseProduct.specs,
      coa: eagerExtras.coa || baseProduct.coa,
      customFields:
        eagerExtras.customFields && typeof eagerExtras.customFields === "object"
          ? eagerExtras.customFields
          : baseProduct.customFields,
    };
  } catch (error) {
    console.error("Failed to fetch WooCommerce product", error);
    return null;
  }
};

export const fetchProductExtras = async ({ slug }) => {
  if (!slug) return null;

  try {
    return await fetchWordPressProductExtrasBySlug(slug);
  } catch {
    return null;
  }
};

export const useProductsQuery = () => {
  return useQuery({
    queryKey: ["products", shouldUseWooSource() ? "woo" : "mock"],
    queryFn: fetchAllProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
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
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useProductExtrasQuery = ({ slug }) => {
  return useQuery({
    queryKey: ["product-extras", slug],
    queryFn: () => fetchProductExtras({ slug }),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 2,
    retryDelay: 700,
    refetchOnWindowFocus: false,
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
