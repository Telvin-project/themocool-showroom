import React, { useState } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: string; search?: string; filter?: 'featured' | 'latest' | 'bestseller' | 'deals' }
  | { page: 'product'; slug: string }
  | { page: 'checkout' }
  | { page: 'account'; tab?: 'profile' | 'orders' | 'paysmallsmall' | 'wishlist' | 'addresses' | 'payments' }
  | { page: 'admin' };

interface NavbarProps {
  route: AppRoute;
  navigate: (r: AppRoute) => void;
  onOpenAuthModal: () => void;
}

export function Navbar({ route, navigate, onOpenAuthModal }: NavbarProps) {
  const { categories, cartCount, wishlistIds, setIsCartOpen, products } = useStore();
  const { user, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const quickResults = searchQuery.trim().length > 1
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.sku.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate({ page: 'shop', search: searchQuery.trim() });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark + Official Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 -ml-2 text-slate-700 hover:text-slate-900 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none"
          >
            <img
              src="/migrated/brand/logo-dark.png"
              alt="Haier Thermocool Showroom Abuja"
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="hidden sm:inline font-display font-bold text-sm tracking-tight text-slate-900">
              Thermocool Showroom Abuja
            </span>
          </button>
        </div>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#004A99] ${
              route.page === 'home' ? 'text-[#004A99] font-semibold' : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#004A99] ${
              route.page === 'shop' ? 'text-[#004A99] font-semibold' : ''
            }`}
          >
            Shop
          </button>
          <div
            className="relative"
            onMouseEnter={() => setCatDropdownOpen(true)}
            onMouseLeave={() => setCatDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatDropdownOpen(!catDropdownOpen)}
              className="flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#004A99] py-2"
            >
              <span>Categories</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {catDropdownOpen && (
              <div className="absolute left-0 top-full w-64 bg-white border border-slate-200 rounded-xl shadow-lg p-2 grid grid-cols-1 gap-0.5 z-50">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setCatDropdownOpen(false);
                      navigate({ page: 'shop', category: cat.slug });
                    }}
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#004A99] rounded-lg text-left"
                  >
                    <span>{cat.name}</span>
                    <span className="text-slate-400 tabular-nums">{cat.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'account', tab: 'orders' })}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#004A99]"
          >
            Orders
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate({ page: 'admin' })}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#004A99] ${
                route.page === 'admin' ? 'text-[#004A99] font-semibold' : ''
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin</span>
            </button>
          )}
        </nav>

        {/* Zone 3: Interactive utility actions (Search, Wishlist, Account, Cart) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="p-2 text-slate-700 hover:text-[#004A99] rounded-lg transition-colors"
            aria-label="Search products"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'account', tab: 'wishlist' })}
            className="relative p-2 text-slate-700 hover:text-[#004A99] rounded-lg transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistIds.size > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-slate-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {wishlistIds.size}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => (user ? navigate({ page: 'account', tab: 'profile' }) : onOpenAuthModal())}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:text-[#004A99] rounded-lg transition-colors whitespace-nowrap shrink-0"
            aria-label="Account"
          >
            <User className="w-5 h-5" />
            <span className="hidden md:inline max-w-[110px] truncate">
              {user ? user.displayName?.split(' ')[0] || 'Account' : 'Account'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3 py-2 bg-[#0F172A] text-white text-xs font-semibold rounded-lg hover:bg-[#004A99] transition-colors whitespace-nowrap shrink-0"
            aria-label="Open shopping cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums font-mono">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ page: 'home' });
              }}
              className="px-3 py-2.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ page: 'shop' });
              }}
              className="px-3 py-2.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              Shop All Products
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ page: 'account', tab: 'orders' });
              }}
              className="px-3 py-2.5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              My Account & Orders
            </button>
            {user && isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate({ page: 'admin' });
                }}
                className="px-3 py-2.5 text-left text-sm font-semibold text-[#004A99] hover:bg-slate-50 rounded-lg"
              >
                Admin Dashboard
              </button>
            )}
          </div>
          <div className="pt-2 border-t border-slate-100">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1">
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate({ page: 'shop', category: c.slug });
                  }}
                  className="px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg truncate"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search refrigerators, HTF-202VS, inverter AC, generators..."
                className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#004A99] text-white text-xs font-semibold rounded-lg hover:bg-[#003875] shrink-0"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
            {quickResults.length > 0 && (
              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {quickResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate({ page: 'product', slug: item.slug });
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left"
                  >
                    <img
                      src={item.images[0] || '/migrated/brand/logo-dark.png'}
                      alt={item.name}
                      className="w-12 h-12 object-contain bg-white border border-slate-100 rounded-lg p-1 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900 tabular-nums shrink-0">
                      ₦{item.price.toLocaleString('en-NG')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
