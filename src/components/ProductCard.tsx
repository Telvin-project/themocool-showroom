import React, { useState } from 'react';
import { Heart, ShoppingBag, Package } from 'lucide-react';
import { Product } from '../types';
import { formatNaira } from '../data/storeDefaults';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onSelect: (slug: string) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlistIds } = useStore();
  const [imgError, setImgError] = useState(false);
  const isWishlisted = wishlistIds.has(product.id);
  const hasDiscount = product.regularPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)
    : 0;

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-white border-b border-slate-100 overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(product.slug)}
          className="w-full h-full flex items-center justify-center p-3 sm:p-4 focus-visible:outline-none"
          aria-label={`View ${product.name}`}
        >
          {!imgError && product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-400 rounded-lg p-3 text-center">
              <Package className="w-8 h-8 mb-1.5 stroke-1.5" />
              <span className="text-[11px] font-medium line-clamp-2">{product.name}</span>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center transition-colors ${
            isWishlisted ? 'text-[#004A99]' : 'text-slate-400 hover:text-slate-800'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-1 truncate">
            <span className="uppercase tracking-wider truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className={product.inStock ? 'text-emerald-700' : 'text-slate-400'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
            {hasDiscount && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#004A99] font-semibold">-{discountPercent}%</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(product.slug)}
            className="text-left w-full"
          >
            <h3 className="font-display text-xs sm:text-sm font-semibold text-slate-900 line-clamp-2 leading-snug hover:text-[#004A99] transition-colors">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="pt-1 space-y-2.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-sm sm:text-base font-bold text-slate-900 tabular-nums">
              {formatNaira(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatNaira(product.regularPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              product.inStock
                ? 'bg-[#0F172A] text-white hover:bg-[#004A99]'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>{product.inStock ? 'Add to Cart' : 'Unavailable'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
