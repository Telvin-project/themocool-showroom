import React, { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { AppRoute } from '../components/Navbar';

interface ShopPageProps {
  initialCategory?: string;
  initialSearch?: string;
  initialFilter?: 'featured' | 'latest' | 'bestseller' | 'deals';
  navigate: (r: AppRoute) => void;
}

const ITEMS_PER_PAGE = 24;

export function ShopPage({
  initialCategory,
  initialSearch,
  initialFilter,
  navigate,
}: ShopPageProps) {
  const { products, categories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch || '');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [specialFilter, setSpecialFilter] = useState<string>(initialFilter || 'all');
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
    setSearchTerm(initialSearch || '');
    setSpecialFilter(initialFilter || 'all');
    setPage(1);
  }, [initialCategory, initialSearch, initialFilter]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter(
        (p) =>
          p.categorySlug === selectedCategory ||
          p.categories.some((c) => c.toLowerCase().replace(/\s+/g, '-') === selectedCategory)
      );
    }

    if (specialFilter === 'featured') list = list.filter((p) => p.featured);
    else if (specialFilter === 'latest') list = list.filter((p) => p.latestArrival);
    else if (specialFilter === 'bestseller') list = list.filter((p) => p.bestSeller);
    else if (specialFilter === 'deals') {
      list = list.filter((p) => p.categorySlug === 'deals' || p.onSale || p.regularPrice > p.price);
    }

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'latest') {
      list.sort((a, b) => (b.wcId || 0) - (a.wcId || 0));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, selectedCategory, searchTerm, sortBy, inStockOnly, specialFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'All Appliances'
      : categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory;

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E] mb-1">
            Haier Thermocool Catalogue
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {activeCategoryName}
          </h1>
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            Showing {paginated.length} of {filteredProducts.length} genuine products
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              placeholder="Search model, capacity, SKU..."
              className="pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-lg w-full sm:w-64 focus:outline-none focus:border-slate-900"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            aria-label="Sort products"
            className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
          >
            <option value="featured">Sort: Featured</option>
            <option value="latest">Sort: Latest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSpecialFilter('all');
            setPage(1);
          }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'all' && specialFilter === 'all'
              ? 'bg-[#0F172A] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900'
          }`}
        >
          All ({products.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.slug);
              setSpecialFilter('all');
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-[#0F172A] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900'
            }`}
          >
            {cat.name}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 pl-3 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setPage(1);
            }}
            className="rounded border-slate-300 text-[#C8102E] focus:ring-[#C8102E]"
          />
          <span>In stock only</span>
        </label>
      </div>

      {/* Product Grid: EXACTLY TWO COLUMNS ON MOBILE (grid-cols-2), responsive on desktop */}
      {paginated.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <SlidersHorizontal className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-1">
            No matching appliances found
          </h2>
          <p className="text-sm text-slate-500 mb-5">
            Try clearing your search filter or switching appliance categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchTerm('');
              setSpecialFilter('all');
              setInStockOnly(false);
            }}
            className="px-5 py-2.5 bg-[#0F172A] text-white text-xs font-semibold rounded-lg hover:bg-[#C8102E]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {paginated.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(slug) => navigate({ page: 'product', slug })}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg disabled:opacity-40 hover:border-slate-900"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              onClick={() => {
                setPage(pNum);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-9 h-9 text-xs font-semibold rounded-lg tabular-nums ${
                pNum === currentPage
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900'
              }`}
            >
              {pNum}
            </button>
          ))}
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg disabled:opacity-40 hover:border-slate-900"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
