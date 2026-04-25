import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProductBySlugQuery, useProductsQuery } from "../api/woocommerce";
import useCartStore from "../store/cartStore";
import { formatPrice } from "../lib/utils";
import FAQAccordion from "../components/home/FAQAccordion";
import ProductCard from "../components/product/ProductCard";

const BUNDLES = [
  { qty: 1, label: "Buy 1", sub: "Standard", discount: 0, popular: false },
  { qty: 3, label: "Buy 3", sub: "Save 5%", discount: 0.05, popular: true },
  { qty: 6, label: "Buy 6+", sub: "Save 10%", discount: 0.1, popular: false },
];

import badge30Day from "../assets/badge-30-day-grey.svg";
import badge100 from "../assets/badge-100-grey.svg";
import badgeReturns from "../assets/badge-easy-return-grey.svg";
import badgeSecure from "../assets/badge-secure-grey.svg";
import badgeShipping from "../assets/badge-shipping-grey.svg";
import badgeThirdParty from "../assets/badge-third-party-grey.svg";
import badgeTracking from "../assets/badge-tracking-grey.svg";

const ProductDetail = () => {
  const { slug } = useParams();
  const { data: product, isLoading } = useProductBySlugQuery(slug);
  const { data: allProducts = [] } = useProductsQuery();
  const { addItem } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedBundle, setSelectedBundle] = useState(0);

  const aboutHtml = useMemo(() => {
    const rawHtml = product?.descriptionHtml || "";
    if (!rawHtml || typeof DOMParser === "undefined") return rawHtml;

    try {
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const firstParagraph = doc.querySelector("p");
      const firstText = firstParagraph?.textContent
        ?.replace(/\s+/g, " ")
        .trim();
      const normalizedTitle = (product?.title || "")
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
  }, [product?.descriptionHtml, product?.title]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-bluum-text-secondary">Loading product...</p>
      </div>
    );
  }

  if (!product) {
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

  const variant = product.variants[selectedVariant];
  const relatedProducts = allProducts
    .filter((p) => p.handle !== product.handle && p.availableForSale)
    .slice(0, 4);
  const unitPrice = parseFloat(variant.price.amount);

  const handleAddToCart = () => {
    const bundle = BUNDLES[selectedBundle];
    addItem(product, variant, bundle.qty);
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

  return (
    <div className="min-h-screen">
      {/* Product Content */}
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-bluum-xl overflow-hidden bg-bluum-bg-alt mb-3">
              <img
                src={product.images[selectedImage]?.url}
                alt={product.images[selectedImage]?.altText || product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-bluum overflow-hidden border-2 transition-colors ${
                      i === selectedImage
                        ? "border-bluum-text"
                        : "border-transparent hover:border-bluum-border"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.altText}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-4">
            <h1 className="text-heading-1 text-bluum-text mb-3">
              {product.title}
            </h1>

            {/* Lab Badges */}
            {product.coa && (
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f2f2] text-[11px] font-medium text-bluum-text">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-bluum-text-muted"
                  >
                    <path d="M5 8h14M5 8a2 2 0 1 0 0-4h14a2 2 0 1 0 0 4M5 8l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2L19 8" />
                  </svg>
                  Batch #{product.coa.batchNumber}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f2f2] text-[11px] font-medium text-bluum-text">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-bluum-text-muted"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  Report #{product.coa.reportNumber}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f2f2] text-[11px] font-medium text-bluum-text">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-bluum-text-muted"
                  >
                    <path d="M20 14V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5M20 14l-8-8M20 14h-5v-5" />
                  </svg>
                  Tested at {product.coa.purity} purity
                </span>
              </div>
            )}

            {/* Variant Selector */}
            {product.variants.length > 1 && (
              <div className="mb-6">
                <p className="text-[17px] text-[#191919] mb-3">
                  Size: {variant.title}
                </p>
                <div className="flex gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(i)}
                      className={`px-6 py-2.5 rounded-[8px] border text-sm transition-all ${
                        i === selectedVariant
                          ? "border-[#111] text-[#111]"
                          : "border-[#eaeaea] text-[#666] hover:border-[#ccc]"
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
                const original = unitPrice * bundle.qty;
                const total = original * (1 - bundle.discount);
                const isActive = i === selectedBundle;
                return (
                  <button
                    key={bundle.qty}
                    onClick={() => setSelectedBundle(i)}
                    disabled={!variant.availableForSale}
                    className={`relative flex flex-col items-center justify-start text-center rounded-[8px] py-4 px-2 border transition-all cursor-pointer ${
                      isActive
                        ? "border-[1.5px] border-[#111] bg-white"
                        : "border border-[#eaeaea] bg-white hover:border-[#ccc]"
                    } ${!variant.availableForSale ? "opacity-50 pointer-events-none" : ""}`}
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
                          : `$${unitPrice.toFixed(2)}`}
                      </span>
                    ) : (
                      <>
                        <span className="text-[15px] font-bold text-[#111] mt-3 block">
                          {!variant.availableForSale
                            ? "N/A"
                            : `$${total.toFixed(2)}`}
                        </span>
                        <span className="text-[11px] text-[#999] line-through h-[14px]">
                          {!variant.availableForSale
                            ? ""
                            : `$${original.toFixed(2)}`}
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!variant.availableForSale}
              className="w-full py-[18px] rounded-[8px] bg-[#C8DAE8] text-[#111] font-semibold text-[16px] hover:bg-[#b0c8db] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed mb-5"
            >
              {variant.availableForSale ? "Add to cart" : "Sold Out"}
            </button>

            {/* Guarantee Icons */}
            <div className="flex flex-wrap justify-between gap-y-4 mb-6">
              {guarantees.map((g, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5 w-[13%] min-w-[52px]"
                >
                  <img
                    src={g.icon}
                    alt={g.label.replace("\n", " ")}
                    className="w-10 h-10 object-contain"
                  />
                  <span className="text-[9px] text-center text-[#555] leading-tight whitespace-pre-line font-medium">
                    {g.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Research Use Only */}
            <div className="bg-[#f5f5f5] rounded-[16px] p-6 text-center lg:text-left">
              <p className="text-sm font-bold text-[#111] mb-2.5 tracking-wide uppercase">
                RESEARCH USE ONLY
              </p>
              <p className="text-[14.5px] text-[#444] leading-[1.6]">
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
        <div className="mt-20 max-w-[972px] mx-auto">
          <h2 className="text-[28px] md:text-[32px] font-bold text-[#111] mb-6 tracking-tight">
            About {product.title}
          </h2>
          <div
            className="text-[16px] text-[#444] leading-[1.8]"
            dangerouslySetInnerHTML={{ __html: aboutHtml }}
          />
        </div>

        {/* Chemical Formulation Table */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <div className="mt-12 max-w-[972px] mx-auto">
            <div className="rounded-[12px] overflow-hidden border border-white">
              <table
                className="w-full border-collapse"
                style={{ borderSpacing: 0 }}
              >
                <tbody>
                  {Object.entries(product.specs).map(([key, value], i) => (
                    <tr
                      key={key}
                      className="border-b border-white last:border-0 hover:bg-black/5 transition-colors"
                    >
                      <th className="text-left text-[14px] font-semibold text-[#111] px-6 py-4 w-[280px] bg-[#C8DAE8]/60 align-top">
                        {formatSpecLabel(key)}
                      </th>
                      <td className="text-[14.5px] text-[#222] px-6 py-4 bg-[#C8DAE8]/20 align-top leading-relaxed">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-bluum-border">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[32px] md:text-[40px] leading-tight tracking-tight font-medium text-bluum-text">
                Related Peptides
              </h2>
              <Link
                to="/shop"
                className="group hidden sm:inline-flex items-center justify-center px-[22px] py-[10px] bg-[#EEEDEB] hover:bg-[#E2E1DE] text-[#24201F] rounded-full text-[18px] md:text-[20px] font-medium transition-all"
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
      <FAQAccordion />
    </div>
  );
};

export default ProductDetail;
