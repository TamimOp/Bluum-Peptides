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
const FEATURED_PRODUCTS_CACHE_KEY = "bluum_featured_products_cache_v1";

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

const PRODUCTS_CACHE_KEY = "bluum_products_cache_v1";

const readSessionCache = (key) => {
  if (typeof sessionStorage === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeSessionCache = (key, value) => {
  if (typeof sessionStorage === "undefined") return;

  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/availability errors.
  }
};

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

const normalizeSelectedOptions = ({ attributes = [], variationText = "" }) => {
  if (Array.isArray(attributes) && attributes.length > 0) {
    return attributes
      .map((attribute) => {
        const name = String(attribute?.name || "").trim();
        const value = String(attribute?.value || "").trim();
        return name && value ? { name, value } : null;
      })
      .filter(Boolean);
  }

  if (!variationText) return [];

  return variationText
    .split(",")
    .map((pair) => pair.trim())
    .map((pair) => {
      const separatorIndex = pair.indexOf(":");
      if (separatorIndex === -1) return null;

      const name = pair.slice(0, separatorIndex).trim();
      const value = pair.slice(separatorIndex + 1).trim();
      return name && value ? { name, value } : null;
    })
    .filter(Boolean);
};

const normalizeVariationProduct = (variation, fallbackCurrencyCode = "USD") => {
  const currencyMinorUnit = variation?.prices?.currency_minor_unit ?? 2;
  const currencyCode = variation?.prices?.currency_code || fallbackCurrencyCode;
  const selectedOptions = normalizeSelectedOptions({
    attributes: variation?.attributes,
    variationText: variation?.variation || "",
  });

  const titleFromOptions = selectedOptions
    .map((option) => option.value)
    .join(" / ");
  const priceAmount = centsToAmountString(
    variation?.prices?.price,
    currencyMinorUnit,
  );
  const compareAtAmount = variation?.prices?.regular_price
    ? centsToAmountString(variation.prices.regular_price, currencyMinorUnit)
    : null;
  const isInStock =
    typeof variation?.is_in_stock === "boolean"
      ? variation.is_in_stock
      : variation?.stock_status === "instock";

  return {
    id: String(variation.id),
    title:
      titleFromOptions || variation?.variation || variation?.name || "Default",
    price: { amount: priceAmount, currencyCode },
    compareAtPrice: compareAtAmount
      ? { amount: compareAtAmount, currencyCode }
      : null,
    availableForSale: Boolean(variation?.is_purchasable) && Boolean(isInStock),
    quantityAvailable: isInStock ? 999 : 0,
    selectedOptions,
  };
};

const buildPlaceholderVariantsFromProduct = ({
  product,
  minPrice,
  compareAtMinPrice,
  currencyCode,
  isInStock,
}) => {
  const variationRefs = Array.isArray(product?.variations)
    ? product.variations
    : [];

  if (!variationRefs.length) return [];

  return variationRefs.map((variationRef, index) => {
    const selectedOptions = normalizeSelectedOptions({
      attributes: variationRef?.attributes,
      variationText: variationRef?.variation || "",
    });

    const titleFromOptions = selectedOptions
      .map((option) => option.value)
      .join(" / ");

    return {
      id: String(variationRef?.id || `${product?.id}-variation-${index + 1}`),
      title:
        titleFromOptions ||
        variationRef?.variation ||
        `${product?.name || "Variant"} ${index + 1}`,
      price: { amount: minPrice, currencyCode },
      compareAtPrice: compareAtMinPrice
        ? { amount: compareAtMinPrice, currencyCode }
        : null,
      availableForSale: Boolean(isInStock),
      quantityAvailable: isInStock ? 999 : 0,
      selectedOptions,
    };
  });
};

const normalizeStoreProduct = (product, options = {}) => {
  const { includeContent = true } = options;
  const content = includeContent ? product.description || "" : "";
  const extracted = includeContent
    ? extractAboutAndSpecsFromHtml(content)
    : { aboutHtml: "", specs: null };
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
  const placeholderVariants = buildPlaceholderVariantsFromProduct({
    product,
    minPrice,
    compareAtMinPrice,
    currencyCode,
    isInStock,
  });

  return {
    id: String(product.id),
    handle: product.slug,
    title: product.name,
    description: htmlToPlain(
      includeContent
        ? product.short_description || product.description || ""
        : product.short_description || "",
    ),
    descriptionHtml: includeContent ? extracted.aboutHtml : "",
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
    variants:
      placeholderVariants.length > 0
        ? placeholderVariants
        : [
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
    specs: includeContent ? extracted.specs : null,
    coa: null,
    customFields: {},
  };
};

const fetchStoreProductVariations = async (productId, fallbackCurrencyCode) => {
  if (!WOOCOMMERCE_STORE_API_BASE || !productId) return [];

  try {
    const response = await fetchJsonWithTimeout(
      `${WOOCOMMERCE_STORE_API_BASE}/products?type=variation&parent=${encodeURIComponent(productId)}&per_page=100&orderby=menu_order&order=asc`,
      DEFAULT_FETCH_TIMEOUT_MS,
    );
    if (!response.ok) return [];

    const data = await response.json();
    if (!Array.isArray(data)) return [];

    return data.map((variation) =>
      normalizeVariationProduct(variation, fallbackCurrencyCode),
    );
  } catch {
    return [];
  }
};

const orderVariationsByIds = (variations, orderedIds = []) => {
  if (!Array.isArray(variations) || !variations.length) return [];

  if (!Array.isArray(orderedIds) || !orderedIds.length) {
    return variations;
  }

  const variationMapById = new Map(
    variations.map((variation) => [String(variation.id), variation]),
  );

  const ordered = orderedIds
    .map((id) => variationMapById.get(String(id)))
    .filter(Boolean);

  return [
    ...ordered,
    ...variations.filter(
      (variation) => !ordered.some((item) => item.id === variation.id),
    ),
  ];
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

  const listFields = [
    "id",
    "slug",
    "name",
    "type",
    "short_description",
    "images",
    "prices",
    "categories",
    "tags",
    "variations",
    "attributes",
    "is_in_stock",
    "stock_status",
  ].join(",");

  let response = await fetchJsonWithTimeout(
    `${WOOCOMMERCE_STORE_API_BASE}/products?per_page=100&orderby=date&order=desc&_fields=${encodeURIComponent(listFields)}`,
    DEFAULT_FETCH_TIMEOUT_MS,
  );

  if (!response.ok) {
    // Some Store API installs may not support _fields; retry with full payload.
    response = await fetchJsonWithTimeout(
      `${WOOCOMMERCE_STORE_API_BASE}/products?per_page=100&orderby=date&order=desc`,
      DEFAULT_FETCH_TIMEOUT_MS,
    );
  }
  if (!response.ok) {
    throw new Error("Failed to fetch WooCommerce products");
  }
  const data = await response.json();
  const products = Array.isArray(data)
    ? data.map((item) => normalizeStoreProduct(item, { includeContent: false }))
    : [];

  writeSessionCache(PRODUCTS_CACHE_KEY, {
    at: Date.now(),
    data: products,
  });

  return products;
};

const fetchWordPressProductExtrasById = async (productId) => {
  if (!productId) return null;

  const restBases = getWordPressRestBases();
  const endpoints = [`product/${productId}`, `products/${productId}`];

  for (const base of restBases) {
    for (const endpoint of endpoints) {
      try {
        const response = await fetchJsonWithTimeout(
          `${base}/${endpoint}`,
          EXTRAS_FETCH_TIMEOUT_MS,
        );
        if (!response.ok) continue;

        const data = await response.json();
        if (data && typeof data === "object") {
          return extractProductExtras(data);
        }
      } catch {
        continue;
      }
    }
  }

  return null;
};

const fetchWordPressProductExtrasBySlug = async (slug) => {
  if (!slug) return null;

  const restBases = getWordPressRestBases();
  const encodedSlug = encodeURIComponent(slug);
  const endpoints = [
    `product?slug=${encodedSlug}`,
    `products?slug=${encodedSlug}`,
  ];

  for (const base of restBases) {
    for (const endpoint of endpoints) {
      try {
        const response = await fetchJsonWithTimeout(
          `${base}/${endpoint}`,
          EXTRAS_FETCH_TIMEOUT_MS,
        );
        if (!response.ok) continue;

        const data = await response.json();
        const entity = Array.isArray(data) ? data[0] : data;

        if (entity && typeof entity === "object") {
          return extractProductExtras(entity);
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
    const response = await fetchJsonWithTimeout(
      `${WOOCOMMERCE_STORE_API_BASE}/products?slug=${encodeURIComponent(slug)}`,
      DEFAULT_FETCH_TIMEOUT_MS,
    );
    if (!response.ok) return null;

    const data = await response.json();
    const rawProduct = Array.isArray(data) && data[0] ? data[0] : null;
    const baseProduct = rawProduct
      ? normalizeStoreProduct(rawProduct, { includeContent: true })
      : null;
    if (!baseProduct) return null;

    return baseProduct;
  } catch (error) {
    console.error("Failed to fetch WooCommerce product", error);
    return null;
  }
};

export const fetchProductVariations = async ({
  productId,
  fallbackCurrencyCode = "USD",
  orderedVariationIds = [],
}) => {
  if (!productId) return [];

  try {
    const variations = await fetchStoreProductVariations(
      productId,
      fallbackCurrencyCode,
    );

    return orderVariationsByIds(variations, orderedVariationIds);
  } catch {
    return [];
  }
};

export const fetchProductExtras = async ({ productId, slug }) => {
  if (!productId && !slug) return null;

  try {
    if (slug) {
      const extrasBySlug = await fetchWordPressProductExtrasBySlug(slug);
      if (extrasBySlug) return extrasBySlug;
    }

    if (productId) {
      return await fetchWordPressProductExtrasById(productId);
    }

    return null;
  } catch {
    return null;
  }
};

export const useProductsQuery = () => {
  const cachedProducts = readSessionCache(PRODUCTS_CACHE_KEY)?.data || [];

  return useQuery({
    queryKey: ["products", shouldUseWooSource() ? "woo" : "mock"],
    queryFn: fetchAllProducts,
    placeholderData: cachedProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useFeaturedProductsQuery = (limit = 10) => {
  const cachedFeaturedProducts =
    readSessionCache(`${FEATURED_PRODUCTS_CACHE_KEY}_${limit}`)?.data || [];

  return useQuery({
    queryKey: [
      "featured-products",
      shouldUseWooSource() ? "woo" : "mock",
      limit,
    ],
    queryFn: async () => {
      if (!shouldUseWooSource()) return [];
      const all = await fetchAllProducts();
      const featured = all.filter((p) => p.availableForSale).slice(0, limit);
      writeSessionCache(`${FEATURED_PRODUCTS_CACHE_KEY}_${limit}`, {
        at: Date.now(),
        data: featured,
      });
      return featured;
    },
    placeholderData: cachedFeaturedProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useProductBySlugQuery = (slug, options = {}) => {
  const { placeholderData } = options;

  return useQuery({
    queryKey: ["product", slug, shouldUseWooSource() ? "woo" : "mock"],
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
    staleTime: 0,
    gcTime: 15 * 60 * 1000,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
    placeholderData,
  });
};

export const useProductExtrasQuery = ({ productId, slug }) => {
  return useQuery({
    queryKey: ["product-extras", productId, slug],
    queryFn: () => fetchProductExtras({ productId, slug }),
    enabled: Boolean(productId || slug),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 2,
    retryDelay: 700,
    refetchOnWindowFocus: false,
  });
};

export const useProductVariationsQuery = ({
  productId,
  fallbackCurrencyCode,
  orderedVariationIds = [],
}) => {
  return useQuery({
    queryKey: [
      "product-variations",
      productId,
      fallbackCurrencyCode,
      orderedVariationIds.join(","),
    ],
    queryFn: () =>
      fetchProductVariations({
        productId,
        fallbackCurrencyCode,
        orderedVariationIds,
      }),
    enabled: Boolean(productId),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 1,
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
        return Array.isArray(data)
          ? data.map((item) =>
              normalizeStoreProduct(item, { includeContent: false }),
            )
          : [];
      } catch (error) {
        console.error("Failed to search WooCommerce products", error);
        return [];
      }
    },
    enabled: Boolean(query),
  });
};
