import { useMemo, useState, useRef, useCallback, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import {
  useProductBySlugQuery,
  useProductExtrasQuery,
  useProductVariationsQuery,
  useProductsQuery,
} from "../api/woocommerce";
import useCartStore from "../store/cartStore";
import { formatPrice } from "../lib/utils";
import FAQAccordion from "../components/home/FAQAccordion";
import ProductCard from "../components/product/ProductCard";
import LabResults from "../components/product/LabResults";

const BUNDLES = [
  { qty: 1, label: "Buy 1", sub: "Standard", discount: 0, popular: false },
  { qty: 3, label: "Buy 3", sub: "Save 5%", discount: 0.05, popular: true },
  { qty: 6, label: "Buy 6 +", sub: "Save 10%", discount: 0.1, popular: false },
];

import badge30Day from "../assets/badge-30-day-grey.svg";
import badge100 from "../assets/badge-100-grey.svg";
import badgeReturns from "../assets/badge-easy-return-grey.svg";
import badgeSecure from "../assets/badge-secure-grey.svg";
import badgeShipping from "../assets/badge-shipping-grey.svg";
import badgeThirdParty from "../assets/badge-third-party-grey.svg";
import badgeTracking from "../assets/badge-tracking-grey.svg";
import labBadgeBoxOpen from "../assets/lab-badge-box-open.svg";
import labBadgeReportText from "../assets/lab-badge-report-text.svg";
import labBadgeTestTube from "../assets/lab-badge-test-tube.svg";

const ProductDetail = () => {
  const { slug } = useParams();
  const location = useLocation();
  const initialProductFromState =
    location.state?.initialProduct?.handle === slug
      ? location.state.initialProduct
      : undefined;

  const { data: product, isLoading } = useProductBySlugQuery(slug, {
    placeholderData: initialProductFromState,
  });
  const { data: productExtras, isFetching: isFetchingProductExtras } =
    useProductExtrasQuery({
      productId: product?.id,
      slug,
    });
  const { data: productVariationDetails = [] } = useProductVariationsQuery({
    productId: product?.id,
    fallbackCurrencyCode: product?.priceRange?.minVariantPrice?.currencyCode,
    orderedVariationIds: Array.isArray(product?.variants)
      ? product.variants.map((variant) => variant.id)
      : [],
  });
  const { data: allProducts = [] } = useProductsQuery();
  const { addItem } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedBundle, setSelectedBundle] = useState(0);
  const [bundleQuantity, setBundleQuantity] = useState(BUNDLES[0].qty);

  // Swipe / slide refs & state (hooks must be before any early returns)
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isHorizontalSwipe = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  // Sticky add-to-cart bar — show once the main button scrolls out of view
  const addToCartRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const mergedProduct = useMemo(() => {
    if (!product) return null;

    const variationDetailsMap = new Map(
      productVariationDetails.map((variation) => [
        String(variation.id),
        variation,
      ]),
    );

    const baseVariants = Array.isArray(product.variants)
      ? product.variants
      : [];
    const mergedVariants =
      variationDetailsMap.size > 0
        ? [
            ...baseVariants.map(
              (variant) =>
                variationDetailsMap.get(String(variant.id)) || variant,
            ),
            ...productVariationDetails.filter(
              (variation) =>
                !baseVariants.some(
                  (variant) => String(variant.id) === String(variation.id),
                ),
            ),
          ]
        : baseVariants;

    const baseProduct = {
      ...product,
      variants: mergedVariants.length > 0 ? mergedVariants : product.variants,
    };

    if (!productExtras) return baseProduct;

    return {
      ...baseProduct,
      specs: productExtras.specs || baseProduct.specs,
      coa: productExtras.coa || baseProduct.coa,
      customFields:
        productExtras.customFields &&
        typeof productExtras.customFields === "object"
          ? productExtras.customFields
          : baseProduct.customFields,
    };
  }, [product, productExtras, productVariationDetails]);

  useEffect(() => {
    const node = addToCartRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(
          !entry.isIntersecting && entry.boundingClientRect.top < 0,
        );
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mergedProduct]);

  // Slider helpers (placed after mergedProduct so totalImages resolves)
  const totalImages = mergedProduct?.images?.length || 0;

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontalSwipe.current = null;
    setIsDragging(true);
    setDragOffset(0);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!touchStartX.current) return;
    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;

    if (isHorizontalSwipe.current === null) {
      isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
    }

    if (isHorizontalSwipe.current) {
      // Prevent browser default vertical scroll/bounce during horizontal drag
      if (e.cancelable) e.preventDefault();
      setDragOffset(deltaX);
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    const threshold = 50;
    if (isHorizontalSwipe.current) {
      if (dragOffset < -threshold) {
        setSelectedImage((prev) => Math.min(prev + 1, totalImages - 1));
      } else if (dragOffset > threshold) {
        setSelectedImage((prev) => Math.max(prev - 1, 0));
      }
    }
    setDragOffset(0);
    touchStartX.current = 0;
    touchStartY.current = 0;
    isHorizontalSwipe.current = null;
  }, [dragOffset, totalImages]);

  const goToSlide = useCallback((index) => {
    setSelectedImage(index);
  }, []);

  const goToPrevSlide = useCallback(() => {
    setSelectedImage((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToNextSlide = useCallback(() => {
    setSelectedImage((prev) => Math.min(prev + 1, totalImages - 1));
  }, [totalImages]);

  const getDragStyle = () => {
    let offset = dragOffset;
    if (selectedImage === 0 && offset > 0) {
      offset = Math.pow(offset, 0.85);
    } else if (selectedImage === totalImages - 1 && offset < 0) {
      offset = -Math.pow(-offset, 0.85);
    }
    return {
      transform: `translateX(calc(-${selectedImage * 100}% + ${offset}px))`,
      transition: isDragging
        ? "none"
        : "transform 400ms cubic-bezier(0.25, 1, 0.5, 1)",
    };
  };

  const aboutHtml = useMemo(() => {
    const rawHtml = mergedProduct?.descriptionHtml || "";
    if (!rawHtml || typeof DOMParser === "undefined") return rawHtml;

    try {
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const firstParagraph = doc.querySelector("p");
      const firstText = firstParagraph?.textContent
        ?.replace(/\s+/g, " ")
        .trim();
      const normalizedTitle = (mergedProduct?.title || "")
        .replace(/\s+/g, " ")
        .trim();

      if (
        firstText &&
        normalizedTitle &&
        firstText.toLowerCase() === `about ${normalizedTitle}`.toLowerCase()
      ) {
        firstParagraph.remove();
      }

      return doc.body.innerHTML;
    } catch {
      return rawHtml;
    }
  }, [mergedProduct?.descriptionHtml, mergedProduct?.title]);

  const pickProductField = useMemo(() => {
    if (!mergedProduct) return () => "";

    const custom =
      mergedProduct.customFields &&
      typeof mergedProduct.customFields === "object"
        ? mergedProduct.customFields
        : {};

    const groupedMeta =
      custom.product_meta_feature ||
      custom.productMetaFeature ||
      custom.product_meta ||
      custom.meta_feature ||
      {};

    const source = {
      ...custom,
      ...(groupedMeta && typeof groupedMeta === "object" ? groupedMeta : {}),
      ...(mergedProduct.coa && typeof mergedProduct.coa === "object"
        ? mergedProduct.coa
        : {}),
    };

    const variantsCount = Array.isArray(mergedProduct.variants)
      ? mergedProduct.variants.length
      : 0;

    const pickVariantValue = (value) => {
      if (value === null || value === undefined) return "";

      if (Array.isArray(value)) {
        const items = value.map((item) => String(item).trim()).filter(Boolean);

        if (!items.length) return "";

        const hasSeparator = items.some((item) => item.includes("***"));
        if (hasSeparator) {
          const separated = items
            .flatMap((item) => item.split("***"))
            .map((item) => item.trim())
            .filter(Boolean);
          if (!separated.length) return "";
          return separated[selectedVariant] || separated[0];
        }

        if (variantsCount > 1 && items.length === variantsCount) {
          return items[selectedVariant] || items[0];
        }

        return items.join(" / ");
      }

      const text = String(value).trim();
      if (!text) return "";

      if (!text.includes("***")) return text;

      const separated = text
        .split("***")
        .map((item) => item.trim())
        .filter(Boolean);

      if (!separated.length) return "";

      return separated[selectedVariant] || separated[0];
    };

    return (...keys) => {
      for (const key of keys) {
        const text = pickVariantValue(source[key]);
        if (text) return text;
      }
      return "";
    };
  }, [mergedProduct, selectedVariant]);

  const productMetaBadges = useMemo(() => {
    const batch = pickProductField(
      "batchNumber",
      "batch",
      "batch_number",
      "batch_no",
    );
    const report = pickProductField(
      "reportNumber",
      "report",
      "report_number",
      "report_no",
    );
    const testedRaw = pickProductField(
      "purity",
      "tested_at",
      "tested",
      "purity_tested",
      "test_result",
    );

    const stripPrefix = (value, pattern) =>
      value
        .replace(pattern, "")
        .replace(/^[:#\-\s]+/, "")
        .trim();

    const normalizedBatch = batch ? stripPrefix(batch, /^batch\s*#?/i) : "";
    const normalizedReport = report ? stripPrefix(report, /^report\s*#?/i) : "";
    const normalizedTested = testedRaw
      ? stripPrefix(testedRaw, /^tested\s*at/i)
      : "";

    const tested = normalizedTested
      ? /purity/i.test(normalizedTested)
        ? normalizedTested
        : `${normalizedTested} Purity`
      : "";

    const badges = [];

    if (normalizedBatch) {
      badges.push({
        key: "batch",
        text: `Batch # ${normalizedBatch}`,
        icon: labBadgeBoxOpen,
      });
    }

    if (normalizedReport) {
      badges.push({
        key: "report",
        text: `Report # ${normalizedReport}`,
        icon: labBadgeReportText,
      });
    }

    if (tested) {
      badges.push({
        key: "tested",
        text: `Tested at ${tested}`,
        icon: labBadgeTestTube,
      });
    }

    return badges;
  }, [pickProductField]);

  const labResults = useMemo(() => {
    const stripPrefix = (value, pattern) =>
      value
        .replace(pattern, "")
        .replace(/^[:#\-\s]+/, "")
        .trim();

    const isUrl = (value) => /^(https?:|\/)/i.test(value);

    const lotRaw = pickProductField(
      "lot",
      "lotNumber",
      "lot_number",
      "lot_no",
      "batchNumber",
      "batch",
      "batch_number",
      "batch_no",
    );
    const reportRaw = pickProductField(
      "reportNumber",
      "report",
      "report_number",
      "report_no",
    );
    const purityRaw = pickProductField(
      "purity",
      "tested_at",
      "tested",
      "purity_tested",
      "test_result",
    );
    const date = pickProductField(
      "date",
      "test_date",
      "tested_date",
      "tested_on",
      "date_of_analysis",
      "analysis_date",
      "report_date",
    );
    const lab = pickProductField(
      "lab",
      "laboratory",
      "lab_name",
      "tested_by",
      "testing_lab",
    );
    const quantity = pickProductField(
      "quantity",
      "amount",
      "content",
      "fill",
      "net_quantity",
    );
    const coaCandidate = pickProductField(
      "coa_url",
      "coaUrl",
      "coa_link",
      "certificate_of_analysis",
      "certificate",
      "coa_file",
      "coa_pdf",
      "report_url",
      "report_file",
      "report_link",
    );
    const endotoxinCandidate = pickProductField(
      "endotoxin_url",
      "endotoxinUrl",
      "endotoxin_report",
      "endotoxin_link",
      "endotoxin",
    );

    const lot = lotRaw ? stripPrefix(lotRaw, /^(lot|batch)\s*#?/i) : "";
    const report = reportRaw ? stripPrefix(reportRaw, /^report\s*#?/i) : "";
    const purity = purityRaw ? stripPrefix(purityRaw, /^tested\s*at/i) : "";
    const coaUrl = isUrl(coaCandidate) ? coaCandidate : "";
    const endotoxinUrl = isUrl(endotoxinCandidate) ? endotoxinCandidate : "";

    if (
      !lot &&
      !report &&
      !purity &&
      !date &&
      !lab &&
      !quantity &&
      !coaUrl &&
      !endotoxinUrl
    ) {
      return [];
    }

    return [
      {
        lot,
        report,
        purity,
        date,
        lab,
        quantity,
        coaUrl,
        endotoxinUrl,
        isCurrent: true,
      },
    ];
  }, [pickProductField]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-bluum-text-secondary">Loading product...</p>
      </div>
    );
  }

  if (!mergedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-2 text-bluum-text mb-3">
            Product not found
          </h2>
          <Link
            to="/shop"
            className="text-sm text-bluum-text-secondary underline"
          >
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const variant = mergedProduct.variants[selectedVariant];
  const hasVariantSelector =
    mergedProduct.variants.length > 1 ||
    (mergedProduct.variants.length === 1 &&
      Array.isArray(mergedProduct.variants[0]?.selectedOptions) &&
      mergedProduct.variants[0].selectedOptions.length > 0);
  const relatedProducts = allProducts
    .filter(
      (p) =>
        p.handle !== mergedProduct.handle &&
        p.availableForSale &&
        p.title !== "Shipping Insurance",
    )
    .slice(0, 4);
  const unitPrice = parseFloat(variant.price.amount);
  const currencyCode = variant.price.currencyCode || "USD";
  const activeBundle = BUNDLES[selectedBundle];
  const activeBundleQuantity =
    activeBundle?.qty === 6 ? bundleQuantity : activeBundle?.qty || 1;
  const bundleDiscount = activeBundle?.discount || 0;
  const discountedUnitPrice = unitPrice * (1 - bundleDiscount);
  const bundleCompareAtPrice = bundleDiscount > 0 ? unitPrice : "";
  const bundleLabel =
    bundleDiscount > 0
      ? `BUY ${activeBundle.qty}+ SAVE ${Math.round(bundleDiscount * 100)}%`
      : "";
  const bundleSavings =
    bundleDiscount > 0 ? unitPrice - discountedUnitPrice : 0;

  const selectBundle = (bundleIndex) => {
    const nextBundle = BUNDLES[bundleIndex];
    if (!nextBundle || !variant.availableForSale) return;

    setSelectedBundle(bundleIndex);
    setBundleQuantity((currentQuantity) => {
      if (nextBundle.qty === 6 && bundleIndex === selectedBundle) {
        return Math.max(6, Number(currentQuantity) || 6);
      }

      return nextBundle.qty;
    });
  };

  const adjustBundleQuantity = (delta) => {
    setBundleQuantity((currentQuantity) =>
      Math.max(6, (Number(currentQuantity) || 6) + delta),
    );
  };

  const handleAddToCart = () => {
    addItem(mergedProduct, variant, activeBundleQuantity, {
      unitPrice: discountedUnitPrice.toFixed(2),
      compareAtPrice: bundleCompareAtPrice
        ? bundleCompareAtPrice.toFixed(2)
        : "",
      bundleLabel,
      bundleSavings: bundleSavings.toFixed(2),
    });
  };

  const guarantees = [
    { icon: badge30Day, label: "Money Back\nGuarantee" },
    { icon: badge100, label: "Satisfaction\nGuarantee" },
    { icon: badgeReturns, label: "Easy\nReturns" },
    { icon: badgeSecure, label: "Secure\nOrdering" },
    { icon: badgeShipping, label: "2-Day\nShipping" },
    { icon: badgeThirdParty, label: "Third Party\nTested" },
    { icon: badgeTracking, label: "Batch & Lot\nTracking" },
  ];

  const formatSpecLabel = (key) => {
    if (key.includes(" ")) return key;
    return key
      .replace(/([A-Z])/g, " $1")
      .trim()
      .replace(/^./, (str) => str.toUpperCase());
  };

  const specEntries = mergedProduct.specs
    ? Object.entries(mergedProduct.specs)
    : [];

  const stickyVariantButtons = mergedProduct.variants.map((v, i) => (
    <button
      key={v.id}
      onClick={() => setSelectedVariant(i)}
      disabled={!v.availableForSale}
      className={`px-4 lg:px-5 py-2 rounded-[9px] border-2 text-sm lg:text-base leading-[1.2] transition-all ${
        i === selectedVariant
          ? "border-[#111] bg-[#f9f9f9] text-[#111]"
          : "border-[#eaeaea] bg-white text-[#666] hover:border-[#ccc]"
      } ${!v.availableForSale ? "opacity-40 line-through cursor-not-allowed" : ""}`}
    >
      {v.title}
    </button>
  ));

  return (
    <div className="min-h-screen">
      {/* Product Content */}
      <div className="max-w-[1460px] mx-auto px-5 lg:px-20 pt-0 pb-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-24">
          {/* Images — full-width slider on mobile, contained on desktop */}
          <div className="-mx-5 lg:mx-0">
            <div
              ref={sliderRef}
              className="relative overflow-hidden bg-bluum-bg-alt aspect-square lg:rounded-bluum-xl"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Slide track */}
              <div className="flex h-full w-full" style={getDragStyle()}>
                {mergedProduct.images.map((img, i) => (
                  <div
                    key={i}
                    className="w-full h-full flex-shrink-0 aspect-square"
                  >
                    <img
                      src={img.url}
                      alt={img.altText || mergedProduct.title}
                      className="w-full h-full object-contain bg-white"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {/* Desktop arrow buttons */}
              {mergedProduct.images.length > 1 && (
                <>
                  <button
                    onClick={goToPrevSlide}
                    className={`hidden lg:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm items-center justify-center shadow-md hover:bg-white transition-all ${
                      selectedImage === 0
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100"
                    }`}
                    aria-label="Previous image"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    onClick={goToNextSlide}
                    className={`hidden lg:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm items-center justify-center shadow-md hover:bg-white transition-all ${
                      selectedImage === mergedProduct.images.length - 1
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100"
                    }`}
                    aria-label="Next image"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}

              {/* Dot indicators */}
              {mergedProduct.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {mergedProduct.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToSlide(i)}
                      className={`rounded-full transition-all duration-200 ${
                        i === selectedImage
                          ? "w-6 h-2 bg-white"
                          : "w-2 h-2 bg-white/50 hover:bg-white/70"
                      }`}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:py-0">
            <h1 className="text-[28px] lg:text-[40px] font-medium text-bluum-text leading-[1.2] tracking-tight">
              {mergedProduct.title}
            </h1>

            {/* Lab Badges */}
            {(productMetaBadges.length > 0 || isFetchingProductExtras) && (
              <div className="flex flex-nowrap lg:flex-wrap gap-1 lg:gap-2 mt-[16px] mb-[16px] overflow-x-auto lg:overflow-x-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden justify-start">
                {productMetaBadges.length > 0
                  ? productMetaBadges.map((badge) => (
                      <span
                        key={badge.key}
                        className="flex-shrink-0 lg:flex-shrink inline-flex items-center gap-[4px] px-[6px] py-[2px] rounded-full bg-[#eaeaea] text-[10px] md:text-[11px] font-medium text-bluum-text whitespace-nowrap"
                      >
                        <img
                          src={badge.icon}
                          alt=""
                          aria-hidden="true"
                          className="w-[11px] h-[11px] lg:w-[13px] lg:h-[13px] object-contain"
                        />
                        {badge.text}
                      </span>
                    ))
                  : [1, 2, 3].map((pill) => (
                      <span
                        key={`badge-skeleton-${pill}`}
                        className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f2f2]"
                      >
                        <span className="w-[13px] h-[13px] rounded-full bg-black/10 animate-pulse" />
                        <span className="h-[11px] w-[120px] rounded bg-black/10 animate-pulse" />
                      </span>
                    ))}
              </div>
            )}

            {/* Variant Selector */}
            {hasVariantSelector && (
              <div className="mb-6 mt-6">
                <p className="text-sm md:text-xl text-bluum-text mb-2 font-medium">
                  Size: {variant.title}
                </p>
                <div className="flex gap-2">
                  {mergedProduct.variants.map((v, i) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(i)}
                      className={`px-4 md:px-6 py-2 md:py-2.5 rounded-[9px] border-2 text-base md:text-[20px] leading-[1.2] transition-all ${
                        i === selectedVariant
                          ? "border-[#111] bg-[#f9f9f9] text-[#111]"
                          : "border-[#eaeaea] bg-[#ffffff] text-[#666] hover:border-[#ccc]"
                      } ${!v.availableForSale ? "opacity-40 line-through cursor-not-allowed" : ""}`}
                      disabled={!v.availableForSale}
                    >
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bundle Pricing Boxes */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {BUNDLES.map((bundle, i) => {
                const isActive = i === selectedBundle;
                const displayQuantity =
                  bundle.qty === 6 && isActive ? bundleQuantity : bundle.qty;
                const original = unitPrice * displayQuantity;
                const total = original * (1 - bundle.discount);
                return (
                  <div
                    key={bundle.qty}
                    role="button"
                    tabIndex={variant.availableForSale ? 0 : -1}
                    aria-pressed={isActive}
                    aria-disabled={!variant.availableForSale}
                    onClick={() => selectBundle(i)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        selectBundle(i);
                      }
                    }}
                    className={`relative flex flex-col items-center justify-start text-center rounded-[8px] py-4 px-2 border transition-all ${
                      isActive
                        ? "border-[1.5px] border-[#111] bg-white"
                        : "border border-[#eaeaea] bg-white hover:border-[#ccc]"
                    } ${variant.availableForSale ? "cursor-pointer" : "opacity-50 pointer-events-none"}`}
                  >
                    {bundle.popular && (
                      <span className="absolute -top-[10px] left-1/2 -translate-x-1/2 bg-[#C8DAE8] text-[#111] text-[11px] font-semibold px-2.5 py-[3px] rounded-[4px] whitespace-nowrap">
                        Popular
                      </span>
                    )}
                    {/* Radio indicator */}
                    <span
                      className={`w-[18px] h-[18px] rounded-full border-[1.5px] flex items-center justify-center mb-2.5 ${isActive ? "border-[#111]" : "border-[#ccc]"}`}
                    >
                      <span
                        className={`w-[10px] h-[10px] rounded-full bg-[#111] transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                      />
                    </span>
                    <span className="text-[14.5px] font-medium text-[#111] leading-5 mb-0.5">
                      {bundle.label}
                    </span>
                    <span className="text-[11.5px] text-[#666] leading-[14.5px]">
                      {bundle.sub}
                    </span>
                    {bundle.qty === 1 ? (
                      <span className="text-[15px] font-bold text-[#111] mt-3 block">
                        {!variant.availableForSale
                          ? "Sold Out"
                          : formatPrice(unitPrice, currencyCode)}
                      </span>
                    ) : (
                      <>
                        <span className="text-[15px] font-bold text-[#111] mt-3 block">
                          {!variant.availableForSale
                            ? "N/A"
                            : formatPrice(total, currencyCode)}
                        </span>
                        <span className="text-[11px] text-[#999] line-through h-[14px]">
                          {!variant.availableForSale
                            ? ""
                            : formatPrice(original, currencyCode)}
                        </span>
                      </>
                    )}
                    {bundle.qty === 6 &&
                      isActive &&
                      variant.availableForSale && (
                        <div className="mt-3 flex items-center w-full rounded-[8px] border border-[#e5e5e5] overflow-hidden bg-[#fafafa]">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              adjustBundleQuantity(-1);
                            }}
                            className="w-8 h-8 flex items-center justify-center text-bluum-text-secondary hover:bg-[#eeeeee] transition-colors text-lg"
                            aria-label="Decrease bundle quantity"
                          >
                            −
                          </button>
                          <span className="flex-1 text-center text-[14px] font-semibold text-[#111] select-none">
                            {bundleQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              adjustBundleQuantity(1);
                            }}
                            className="w-8 h-8 flex items-center justify-center text-bluum-text-secondary hover:bg-[#eeeeee] transition-colors text-lg"
                            aria-label="Increase bundle quantity"
                          >
                            +
                          </button>
                        </div>
                      )}
                  </div>
                );
              })}
            </div>

            {/* Add to Cart */}
            <button
              ref={addToCartRef}
              onClick={handleAddToCart}
              disabled={!variant.availableForSale}
              className="w-full py-4 md:py-[18px] rounded-[8px] bg-[#C8DAE8] text-bluum-text font-semibold text-base md:text-[20px] hover:bg-[#b0c8db] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed mb-5"
            >
              {variant.availableForSale ? "Add to cart" : "Sold Out"}
            </button>

            {/* Guarantee Icons */}
            <div className="flex flex-wrap justify-between gap-y-4 mb-6">
              {guarantees.map((g, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1 w-[13%] min-w-[52px]"
                >
                  <img
                    src={g.icon}
                    alt={g.label.replace("\n", " ")}
                    className="w-[36px] h-[36px] md:w-12 md:h-12 object-contain"
                  />
                  <span className="text-[10px] md:text-[11px] text-center text-[#24201fbf] leading-tight whitespace-pre-line font-medium">
                    {g.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Lab Results */}
            <LabResults entries={labResults} />

            {/* Research Use Only */}
            <div className="bg-[#eaeaea] rounded-[9px] p-4 text-left shadow-[0_22px_45px_#14121114] border border-[rgba(36,33,31,0.08)]">
              <p className="text-base font-bold text-[#2F2B28] mb-1 tracking-wide uppercase">
                RESEARCH USE ONLY
              </p>
              <br />
              <p className="text-base text-[#2F2B28] leading-[1.6] font-medium">
                These compounds are NOT intended for human consumption, clinical
                use, or veterinary applications. We are not affiliated with any
                pharmaceutical companies or their commercial medications. By
                placing an order, you certify these materials will be used
                exclusively for in vitro testing and laboratory experimentation
                only. Bodily introduction of any kind into humans or animals is
                strictly forbidden by law. This product should only be handled
                by licensed, qualified professionals. This product is not a
                drug, food, or cosmetic and may not be misbranded, misused or
                mislabeled as a drug, food or cosmetic.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-20 max-w-[972px] mx-auto px-4 lg:px8 pb-10 lg:pb-20">
          <h2 className="text-[28px] md:text-[48px] font-medium text-bluum-text mb-6 tracking-tight">
            About {mergedProduct.title}
          </h2>
          <div
            className="text-[17px] md:text-xl text-bluum-text leading-[1.6] tracking-[-0.01em] font-normal"
            dangerouslySetInnerHTML={{ __html: aboutHtml }}
          />
        </div>

        {/* Chemical Formulation Table */}
        {mergedProduct.specs && Object.keys(mergedProduct.specs).length > 0 && (
          <div className="max-w-[800px] mx-auto">
            <div className="hidden md:block rounded-[12px] overflow-hidden border border-white">
              <table
                className="w-full border-collapse"
                style={{ borderSpacing: 0 }}
              >
                <tbody>
                  {specEntries.map(([key, value]) => (
                    <tr
                      key={key}
                      className="border-b-2 border-white last:border-0 hover:bg-black/5 transition-colors"
                    >
                      <th className="text-left text-[16px] font-semibold text-bluum-text px-[18px] py-[14px] w-[280px] bg-[#C8DAE8] align-top">
                        {formatSpecLabel(key)}
                      </th>
                      <td className="text-[14px] text-bluum-text px-[18px] py-[14px] bg-[#eaeaea] align-top leading-relaxed">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden overflow-hidden rounded-[12px] border border-white">
              {specEntries.map(([key, value], index) => (
                <div key={key}>
                  <div className="bg-[#C8DAE8] px-[18px] py-[14px] text-[16px] font-semibold text-bluum-text">
                    {formatSpecLabel(key)}
                  </div>
                  <div className="bg-[#f8f9fa] px-[18px] py-[14px] text-[14px] leading-relaxed text-bluum-text">
                    {value}
                  </div>
                  {index < specEntries.length - 1 && (
                    <div className="h-0.5 bg-white" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-0 md:mt-20 pt-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
              <h2 className="text-[28px] md:text-[40px] leading-tight tracking-tight font-medium text-bluum-text">
                Related Peptides
              </h2>
              <Link
                to="/shop"
                className="group inline-flex w-fit items-center justify-center px-[18px] py-[9px] bg-[#EEEDEB] hover:bg-[#E2E1DE] text-[#24201F] rounded-full text-[16px] md:text-[20px] font-medium transition-all"
              >
                <span>Shop All Peptides</span>
                <span className="max-w-0 opacity-0 group-hover:max-w-[20px] group-hover:ml-1.5 group-hover:opacity-100 transition-all duration-300 ease-out flex items-center overflow-hidden">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAQ */}
      <FAQAccordion titleClassName="!text-[32px] md:!text-[48px]" />

      {/* Sticky Add to Cart Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ease-out ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div
          className="bg-white border-t border-[#eaeaea] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] lg:max-w-[800px] lg:mx-auto lg:mb-5 lg:rounded-[16px] lg:border lg:border-[#C8DAE8] lg:shadow-[0_18px_50px_rgba(0,0,0,0.15)]"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="px-4 lg:px-5 py-3 lg:py-4">
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
              {/* Desktop: thumbnail + title with variants underneath */}
              <div className="hidden lg:flex items-center gap-4 min-w-0">
                {mergedProduct.images?.[0] && (
                  <img
                    src={mergedProduct.images[0].url}
                    alt={mergedProduct.title}
                    className="w-[80px] h-[80px] flex-shrink-0 object-contain bg-[#f8f9fa] rounded-[10px]"
                  />
                )}
                <div className="flex flex-col gap-2 min-w-0">
                  <span className="font-semibold text-bluum-text text-[18px] leading-tight truncate">
                    {mergedProduct.title}
                  </span>
                  {hasVariantSelector && (
                    <div className="flex gap-2">{stickyVariantButtons}</div>
                  )}
                </div>
              </div>

              {/* Mobile: variant selector row */}
              {hasVariantSelector && (
                <div className="flex lg:hidden gap-2 justify-center">
                  {stickyVariantButtons}
                </div>
              )}

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!variant.availableForSale}
                className="w-full lg:w-auto lg:ml-auto lg:min-w-[240px] px-6 py-3.5 rounded-[8px] bg-[#C8DAE8] text-bluum-text font-semibold text-base lg:text-[18px] hover:bg-[#b0c8db] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {variant.availableForSale
                  ? `Add to cart  |  ${formatPrice(
                      discountedUnitPrice * activeBundleQuantity,
                      currencyCode,
                    )}`
                  : "Sold Out"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
