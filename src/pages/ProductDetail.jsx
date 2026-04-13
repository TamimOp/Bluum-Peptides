import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductByHandle, getRelatedProducts } from '../api/products'
import useCartStore from '../store/cartStore'
import { formatPrice } from '../lib/utils'
import FAQAccordion from '../components/home/FAQAccordion'
import ProductCard from '../components/product/ProductCard'

const ProductDetail = () => {
  const { slug } = useParams()
  const product = getProductByHandle(slug)
  const { addItem } = useCartStore()
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-heading-2 text-bluum-text mb-3">Product not found</h2>
          <Link to="/shop" className="text-sm text-bluum-text-secondary underline">Back to shop</Link>
        </div>
      </div>
    )
  }

  const variant = product.variants[selectedVariant]
  const relatedProducts = getRelatedProducts(product.handle, 4)

  const handleAddToCart = () => {
    addItem(product, variant, quantity)
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-4">
        <nav className="flex items-center gap-2 text-xs text-bluum-text-muted">
          <Link to="/" className="hover:text-bluum-text transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-bluum-text transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-bluum-text">{product.title}</span>
        </nav>
      </div>

      {/* Product Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-16">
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
                      i === selectedImage ? 'border-bluum-text' : 'border-transparent hover:border-bluum-border'
                    }`}
                  >
                    <img src={img.url} alt={img.altText} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-4">
            <span className="text-xs font-medium text-bluum-text-muted uppercase tracking-wider">{product.productType}</span>
            <h1 className="text-heading-1 text-bluum-text mt-2 mb-4">{product.title}</h1>
            
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-semibold text-bluum-text">
                {formatPrice(variant.price.amount)}
              </span>
              {variant.compareAtPrice && (
                <span className="text-lg text-bluum-text-muted line-through">
                  {formatPrice(variant.compareAtPrice.amount)}
                </span>
              )}
            </div>

            {/* Variant Selector */}
            {product.variants.length > 1 && (
              <div className="mb-6">
                <p className="text-sm font-medium text-bluum-text mb-3">Size</p>
                <div className="flex gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.id}
                      onClick={() => { setSelectedVariant(i); }}
                      className={`px-5 py-2.5 rounded-bluum text-sm font-medium transition-all ${
                        i === selectedVariant
                          ? 'bg-bluum-text text-white shadow-sm'
                          : 'bg-bluum-bg-alt text-bluum-text hover:bg-bluum-bg-card'
                      } ${!v.availableForSale ? 'opacity-40 line-through cursor-not-allowed' : ''}`}
                      disabled={!v.availableForSale}
                    >
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-medium text-bluum-text mb-3">Quantity</p>
              <div className="inline-flex items-center border border-bluum-border rounded-bluum overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-bluum-text-secondary hover:text-bluum-text hover:bg-bluum-bg-alt transition-colors"
                >
                  −
                </button>
                <span className="w-12 h-11 flex items-center justify-center text-sm font-medium text-bluum-text border-x border-bluum-border">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center text-bluum-text-secondary hover:text-bluum-text hover:bg-bluum-bg-alt transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!variant.availableForSale}
              className="w-full py-4 rounded-bluum bg-bluum-text text-white font-medium text-[15px] hover:bg-bluum-accent-hover transition-all duration-300 hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed mb-4"
            >
              {variant.availableForSale ? 'Add to Cart' : 'Sold Out'}
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { icon: '🔬', label: 'Lab Tested' },
                { icon: '🔒', label: 'Secure Payment' },
                { icon: '🚚', label: 'Fast Shipping' },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-bluum bg-bluum-bg-alt text-center">
                  <span className="text-lg">{badge.icon}</span>
                  <span className="text-[11px] font-medium text-bluum-text-secondary">{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="border-t border-bluum-border pt-6 mb-6">
              <h3 className="text-sm font-semibold text-bluum-text mb-3">Description</h3>
              <div className="text-sm text-bluum-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            </div>

            {/* Specs Table */}
            {product.specs && (
              <div className="border-t border-bluum-border pt-6 mb-6">
                <h3 className="text-sm font-semibold text-bluum-text mb-3">Product Specifications</h3>
                <div className="space-y-2">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-bluum-border last:border-0">
                      <span className="text-xs font-medium text-bluum-text-secondary capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-xs text-bluum-text font-medium text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* COA */}
            {product.coa && (
              <div className="border-t border-bluum-border pt-6">
                <h3 className="text-sm font-semibold text-bluum-text mb-3">Certificate of Analysis</h3>
                <div className="bg-bluum-bg-alt rounded-bluum-lg p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] text-bluum-text-muted uppercase tracking-wider">Batch #</p>
                      <p className="text-sm font-medium text-bluum-text mt-0.5">{product.coa.batchNumber}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-bluum-text-muted uppercase tracking-wider">Report #</p>
                      <p className="text-sm font-medium text-bluum-text mt-0.5">{product.coa.reportNumber}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-bluum-text-muted uppercase tracking-wider">Purity</p>
                      <p className="text-sm font-semibold text-green-700 mt-0.5">{product.coa.purity}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-bluum-text-muted uppercase tracking-wider">Lab</p>
                      <p className="text-sm font-medium text-bluum-text mt-0.5">{product.coa.lab}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-bluum-border">
            <h2 className="text-heading-2 text-bluum-text mb-8">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAQ */}
      <FAQAccordion />
    </div>
  )
}

export default ProductDetail
