import { Link } from 'react-router-dom'
import { useState } from 'react'
import useCartStore from '../../store/cartStore'
import useUIStore from '../../store/uiStore'
import { formatPrice } from '../../lib/utils'

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const { openQuickAdd } = useUIStore()
  const { addItem } = useCartStore()

  const mainImage = product.images[0]?.url
  const hoverImage = product.images[1]?.url || mainImage
  const price = product.priceRange.minVariantPrice
  const maxPrice = product.priceRange.maxVariantPrice
  const hasMultiplePrices = price.amount !== maxPrice.amount
  const isSoldOut = !product.availableForSale

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.variants.length === 1) {
      addItem(product, product.variants[0])
    } else {
      openQuickAdd(product)
    }
  }

  return (
    <div
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.handle}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square rounded-bluum-lg overflow-hidden bg-bluum-bg-alt mb-3">
          <img
            src={isHovered ? hoverImage : mainImage}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Sold Out Badge */}
          {isSoldOut && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="bg-white/90 text-bluum-text text-xs font-semibold px-4 py-1.5 rounded-full">
                Sold Out
              </span>
            </div>
          )}

          {/* Quick Add Button */}
          {!isSoldOut && (
            <button
              onClick={handleQuickAdd}
              className="absolute bottom-3 left-3 right-3 py-2.5 rounded-bluum bg-white/90 backdrop-blur-sm text-bluum-text text-sm font-medium
                opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300
                hover:bg-white"
            >
              {product.variants.length === 1 ? 'Add to Cart' : 'Quick Add'}
            </button>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h3 className="text-[15px] font-medium text-bluum-text group-hover:underline decoration-bluum-text-muted underline-offset-2">
            {product.title}
          </h3>
          <p className="text-sm text-bluum-text-secondary mt-0.5">
            {hasMultiplePrices
              ? `From ${formatPrice(price.amount)}`
              : formatPrice(price.amount)
            }
          </p>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
