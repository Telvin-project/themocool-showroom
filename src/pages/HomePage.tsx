import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  CalendarClock,
  Landmark,
  Award,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { AppRoute } from '../components/Navbar';
import { Product } from '../types';

interface HomePageProps {
  navigate: (r: AppRoute) => void;
}

function HorizontalProductRow({
  title,
  subtitle,
  products,
  onViewAll,
  onSelectProduct,
}: {
  title: string;
  subtitle: string;
  products: Product[];
  onViewAll: () => void;
  onSelectProduct: (slug: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const slide = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E] mb-1">
            {subtitle}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label={`Scroll ${title} left`}
            className="hidden sm:flex w-9 h-9 rounded-full border border-slate-200 bg-white items-center justify-center text-slate-700 hover:border-slate-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label={`Scroll ${title} right`}
            className="hidden sm:flex w-9 h-9 rounded-full border border-slate-200 bg-white items-center justify-center text-slate-700 hover:border-slate-900 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onViewAll}
            className="ml-2 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#C8102E] flex items-center gap-1 whitespace-nowrap"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[47%] sm:w-[260px] lg:w-[280px] shrink-0 snap-start"
          >
            <ProductCard product={product} onSelect={onSelectProduct} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomePage({ navigate }: HomePageProps) {
  const { products, categories, settings } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const banners = settings.banners;

  useEffect(() => {
    if (banners.length <= 1) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(id);
  }, [banners.length]);

  const activeBanner = banners[slideIdx] || banners[0];

  const featuredProducts =
    settings.featuredProductIds.length > 0
      ? products.filter((p) => settings.featuredProductIds.includes(p.id))
      : products.filter((p) => p.featured).slice(0, 12);

  const latestArrivals = products.filter((p) => p.latestArrival).slice(0, 12);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 12);
  const specialOffers = products
    .filter((p) => p.categorySlug === 'deals' || p.onSale || p.regularPrice > p.price)
    .slice(0, 12);

  const getCategoryThumb = (slug: string) => {
    const match = products.find((p) => p.categorySlug === slug && p.images.length > 0);
    return match?.images[0] || '/migrated/brand/logo-dark.png';
  };

  return (
    <main>
      {/* Full-Width Promotional Slideshow */}
      <section className="relative bg-[#0F172A] overflow-hidden">
        <div className="relative h-[430px] sm:h-[520px] lg:h-[580px] w-full">
          {activeBanner && (
            <>
              <img
                src={activeBanner.imageUrl}
                alt={activeBanner.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20" />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center">
                <div className="max-w-xl space-y-5">
                  {activeBanner.badgeText && (
                    <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                      {activeBanner.badgeText}
                    </p>
                  )}
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.1] tracking-tight text-balance">
                    {activeBanner.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                    {activeBanner.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          page: 'shop',
                          category:
                            activeBanner.targetCategory === 'all'
                              ? undefined
                              : activeBanner.targetCategory,
                        })
                      }
                      className="px-6 py-3 bg-[#C8102E] text-white text-sm font-semibold rounded-xl hover:bg-[#a60d26] transition-colors inline-flex items-center gap-2"
                    >
                      <span>{activeBanner.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'shop' })}
                      className="px-5 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/25 text-sm font-semibold rounded-xl hover:bg-white/20 transition-colors"
                    >
                      Browse {products.length} Appliances
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {banners.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev - 1 + banners.length) % banners.length)}
                aria-label="Previous slide"
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-black/70 items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % banners.length)}
                aria-label="Next slide"
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-black/70 items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {banners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-7 bg-[#C8102E]' : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Showroom Value Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C8102E] shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">Official Warranty</p>
              <p className="text-[11px] sm:text-xs text-slate-500">100% genuine Haier Thermocool</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#C8102E] shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">Abuja & Nationwide</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Same-day FCT dispatch available</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CalendarClock className="w-5 h-5 text-[#C8102E] shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">PaySmallSmall</p>
              <p className="text-[11px] sm:text-xs text-slate-500">30% min. deposit · flexible plans</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-[#C8102E] shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">Credably BNPL</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Buy Now, Pay Later financing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E] mb-1">
              Showroom Catalogue
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#C8102E] flex items-center gap-1"
          >
            <span>All categories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.slice(0, 12).map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate({ page: 'shop', category: cat.slug })}
              className="group bg-white border border-slate-200 rounded-xl p-3.5 text-left hover:border-slate-900 hover:-translate-y-0.5 transition-all"
            >
              <div className="aspect-[4/3] mb-3 bg-white flex items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={getCategoryThumb(cat.slug)}
                  alt={cat.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <h3 className="font-display text-xs sm:text-sm font-semibold text-slate-900 truncate">
                {cat.name}
              </h3>
              <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">{cat.count} products</p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products Horizontal Slider */}
      <HorizontalProductRow
        title="Featured Showroom Appliances"
        subtitle="Curated Selection"
        products={featuredProducts}
        onViewAll={() => navigate({ page: 'shop', filter: 'featured' })}
        onSelectProduct={(slug) => navigate({ page: 'product', slug })}
      />

      {/* Payment Promotion Banners (Paystack, Bank Transfer, Credably, PaySmallSmall) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 border border-slate-800">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                PaySmallSmall Instalment Plan
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight text-balance">
                Lock in today’s price with just 30% initial deposit
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Choose daily, weekly, or monthly instalments with real-time progress tracking in your dashboard. Items are reserved for you and released upon 100% payment verification.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-xs text-slate-400">Min. 30% deposit · Zero hidden fees</span>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="px-4 py-2 bg-[#C8102E] text-white text-xs font-semibold rounded-lg hover:bg-[#a60d26] transition-colors"
              >
                Start a Plan
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 border border-slate-200">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
                Flexible Checkout Options
              </p>
              <h3 className="font-display text-2xl font-bold text-slate-900 leading-tight text-balance">
                Credably BNPL, Paystack Cards & Direct Bank Transfer
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Split your purchase with Credably Buy Now, Pay Later financing, pay instantly via Paystack (Cards, USSD, Bank), or settle directly into our verified Abuja corporate account.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#C8102E]" /> Paystack
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Landmark className="w-4 h-4 text-[#C8102E]" /> Bank Transfer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#C8102E]" /> Credably BNPL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Arrivals Horizontal Slider */}
      <HorizontalProductRow
        title="Latest Arrivals"
        subtitle="New In Abuja Showroom"
        products={latestArrivals}
        onViewAll={() => navigate({ page: 'shop', filter: 'latest' })}
        onSelectProduct={(slug) => navigate({ page: 'product', slug })}
      />

      {/* Best Sellers Horizontal Slider */}
      <HorizontalProductRow
        title="Best Selling Appliances"
        subtitle="Customer Favorites"
        products={bestSellers}
        onViewAll={() => navigate({ page: 'shop', filter: 'bestseller' })}
        onSelectProduct={(slug) => navigate({ page: 'product', slug })}
      />

      {/* Special Offers Horizontal Slider */}
      {specialOffers.length > 0 && (
        <HorizontalProductRow
          title="Special Offers & Deals"
          subtitle="Showroom Savings"
          products={specialOffers}
          onViewAll={() => navigate({ page: 'shop', filter: 'deals' })}
          onSelectProduct={(slug) => navigate({ page: 'product', slug })}
        />
      )}
    </main>
  );
}
