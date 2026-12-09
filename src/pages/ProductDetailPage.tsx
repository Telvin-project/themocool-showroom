import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  Truck,
  Check,
  Minus,
  Plus,
  CalendarClock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatNaira } from '../data/storeDefaults';
import { ProductCard } from '../components/ProductCard';
import { AppRoute } from '../components/Navbar';

interface ProductDetailPageProps {
  slug: string;
  navigate: (r: AppRoute) => void;
}

export function ProductDetailPage({ slug, navigate }: ProductDetailPageProps) {
  const { products, addToCart, toggleWishlist, wishlistIds, settings } = useStore();
  const product = products.find((p) => p.slug === slug) || products[0];

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [depositPercent, setDepositPercent] = useState(30);
  const [schedule, setSchedule] = useState<'daily' | 'weekly' | 'monthly'>('monthly');

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) return null;

  const isWishlisted = wishlistIds.has(product.id);
  const hasDiscount = product.regularPrice > product.price;
  const savings = hasDiscount ? product.regularPrice - product.price : 0;

  const related = products
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, 4);

  const totalPrice = product.price * qty;
  const minDepositAmount = Math.ceil((totalPrice * depositPercent) / 100);
  const remainingAmount = totalPrice - minDepositAmount;

  const cleanWa = (settings.whatsappNumber || '2349067565256').replace(/[^0-9]/g, '');
  const waText = encodeURIComponent(
    `Hello Thermocool Showroom Abuja! I want to order or inquire about ${product.name} (${formatNaira(
      product.price
    )}). Is it available for delivery?`
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 mb-6 flex-wrap">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="inline-flex items-center gap-1 font-semibold text-slate-800 hover:text-[#004A99]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Shop</span>
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: product.categorySlug })}
          className="hover:text-slate-900"
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="text-slate-900 font-medium truncate">{product.name}</span>
      </div>

      {/* Main Split: Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/3] bg-white border border-slate-200 rounded-2xl flex items-center justify-center p-6 sm:p-10 overflow-hidden">
            <img
              src={product.images[activeImage] || product.images[0] || '/migrated/brand/logo-dark.png'}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-xl bg-white border p-1.5 shrink-0 transition-all ${
                    idx === activeImage
                      ? 'border-[#004A99] ring-1 ring-[#004A99]'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
              <span>
                {product.category} · SKU: <span className="font-mono">{product.sku}</span>
              </span>
              <span
                className={`font-semibold ${
                  product.inStock ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {product.inStock
                  ? `In Stock (${product.stockQuantity} units ready)`
                  : 'Currently Out of Stock'}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-bold text-slate-900 tabular-nums">
                {formatNaira(product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-slate-400 line-through tabular-nums">
                    {formatNaira(product.regularPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#004A99]">
                    Save {formatNaira(savings)}
                  </span>
                </>
              )}
            </div>

            {product.shortDescription && (
              <p className="text-sm text-slate-600 leading-relaxed">{product.shortDescription}</p>
            )}

            {/* Quantity & Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-3 text-slate-700 hover:text-slate-900"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="p-3 text-slate-700 hover:text-slate-900"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, qty);
                }}
                className="flex-1 py-3.5 px-6 bg-[#004A99] text-white text-sm font-semibold rounded-xl hover:bg-[#003875] disabled:bg-slate-200 disabled:text-slate-400 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to wishlist"
                className={`p-3.5 rounded-xl border transition-colors ${
                  isWishlisted
                    ? 'border-[#004A99] text-[#004A99] bg-blue-50'
                    : 'border-slate-200 text-slate-600 hover:border-slate-900'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {product.inStock && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, qty);
                    navigate({ page: 'checkout' });
                  }}
                  className="py-3 px-4 bg-[#0F172A] text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Buy Now / Credably BNPL
                </button>
                <a
                  href={`https://wa.me/${cleanWa}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl hover:border-slate-900 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                  <span>Ask Showroom on WhatsApp</span>
                </a>
              </div>
            )}

            {/* Interactive PaySmallSmall Preview */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <CalendarClock className="w-4 h-4 text-[#004A99]" />
                  PaySmallSmall Estimator (Min. 30% Deposit)
                </span>
                <span className="text-xs font-semibold text-[#004A99] tabular-nums">
                  {depositPercent}% Deposit
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={80}
                step={5}
                value={depositPercent}
                onChange={(e) => setDepositPercent(Number(e.target.value))}
                className="w-full accent-[#004A99]"
              />
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  Initial Deposit:{' '}
                  <strong className="text-slate-900 tabular-nums">
                    {formatNaira(minDepositAmount)}
                  </strong>
                </span>
                <span>
                  Balance:{' '}
                  <strong className="text-slate-900 tabular-nums">
                    {formatNaira(remainingAmount)}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                {(['daily', 'weekly', 'monthly'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSchedule(s)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                      schedule === s
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500">
                Note: Products are released for collection or delivery only after 100% payment verification.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#004A99] shrink-0" />
                <span>Genuine Haier Thermocool Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#004A99] shrink-0" />
                <span>FCT Abuja Same-Day / Nationwide Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specifications */}
      <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Product Overview</h2>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Key Specifications</h2>
          <ul className="space-y-2.5">
            {product.specifications.map((spec, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="w-4 h-4 text-[#004A99] shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
            Related {product.category}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelect={(s) => navigate({ page: 'product', slug: s })}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
