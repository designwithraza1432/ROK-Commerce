import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../types/store';
import { formatPKR } from '../utils/storeLogic';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center justify-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              filled
                ? 'fill-[#FBBF24] text-[#FBBF24]'
                : 'fill-[#E5E7EB] text-[#E5E7EB]'
            }`}
          />
        );
      })}
    </div>
  );
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  layout = 'grid',
  isWishlisted,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}) => {
  if (layout === 'list') {
    return (
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-xl border border-gray-100 shadow-[0_2px_14px_rgba(15,23,42,0.05)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] transition-shadow p-4 flex flex-col sm:flex-row gap-5 items-center"
      >
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="w-40 h-40 shrink-0 rounded-lg overflow-hidden bg-white flex items-center justify-center cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain hover:scale-105 transition-transform duration-200"
          />
        </button>

        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1F55FE]">
            {product.category}
          </p>
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-[15px] font-semibold text-[#111827] hover:text-[#1F55FE] transition-colors text-center sm:text-left cursor-pointer block"
          >
            {product.title}
          </button>
          <div className="flex justify-center sm:justify-start">
            <StarRating rating={product.rating} />
          </div>
          <p className="text-[13px] text-gray-600 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[13px] text-gray-400 line-through">
              {formatPKR(product.originalPrice)}
            </span>
            <span className="text-[16px] font-bold text-[#EE1D23]">
              {formatPKR(product.price)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onToggleWishlist(product)}
              aria-label={
                isWishlisted
                  ? `Remove ${product.title} from wishlist`
                  : `Add ${product.title} to wishlist`
              }
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-[#EE1D23] bg-[#EE1D23]/10 text-[#EE1D23]'
                  : 'border-gray-200 text-gray-500 hover:border-[#1F55FE] hover:text-[#1F55FE]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onAddToCart(product)}
              className="px-4 h-9 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </motion.button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-xl border border-gray-100/90 shadow-[0_2px_16px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.1)] transition-shadow duration-200 p-3.5 flex flex-col relative group h-full"
    >
      {/* Top-right Quick Actions */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          className={`w-8 h-8 rounded-full shadow-sm border flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[#EE1D23] border-[#EE1D23] text-white'
              : 'bg-white/95 border-gray-200 text-gray-600 hover:text-[#EE1D23]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          aria-label={`Add ${product.title} to cart`}
          className="w-8 h-8 rounded-full shadow-sm bg-[#1F55FE] hover:bg-[#1440CC] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
        </motion.button>
      </div>

      {/* Product Image */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="w-full aspect-square rounded-lg overflow-hidden bg-white flex items-center justify-center mb-3 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-200"
        />
      </button>

      {/* Product Title */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="text-[13px] font-medium text-[#1F2937] hover:text-[#1F55FE] transition-colors text-center leading-snug line-clamp-2 min-h-[36px] mb-2 cursor-pointer"
      >
        {product.title}
      </button>

      {/* Star Rating */}
      <div className="mb-2">
        <StarRating rating={product.rating} />
      </div>

      {/* Pricing */}
      <div className="mt-auto flex items-baseline justify-center gap-1.5 flex-wrap tabular-nums">
        <span className="text-[12px] text-[#9CA3AF] line-through">
          {formatPKR(product.originalPrice)}
        </span>
        <span className="text-[13.5px] font-bold text-[#EE1D23]">
          {formatPKR(product.price)}
        </span>
      </div>
    </motion.article>
  );
};
