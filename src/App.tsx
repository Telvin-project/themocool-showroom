import React, { useEffect, useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar, AppRoute } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

function routeToUrl(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.category) params.set('category', route.category);
      if (route.search) params.set('search', route.search);
      if (route.filter) params.set('filter', route.filter);
      const qs = params.toString();
      return qs ? `/shop?${qs}` : '/shop';
    }
    case 'product':
      return `/product/${encodeURIComponent(route.slug)}`;
    case 'checkout':
      return '/checkout';
    case 'account':
      return route.tab ? `/account?tab=${encodeURIComponent(route.tab)}` : '/account';
    case 'admin':
      return '/admin';
  }
}

function urlToRoute(loc: Pick<Location, 'pathname' | 'search'>): AppRoute {
  const params = new URLSearchParams(loc.search);
  if (params.get('checkout_callback')) {
    return { page: 'checkout' };
  }

  const pathname = loc.pathname.replace(/\/+$/, '') || '/';

  if (pathname === '/shop') {
    const category = params.get('category') || undefined;
    const search = params.get('search') || undefined;
    const filterParam = params.get('filter');
    const filter =
      filterParam === 'featured' ||
      filterParam === 'latest' ||
      filterParam === 'bestseller' ||
      filterParam === 'deals'
        ? filterParam
        : undefined;
    return { page: 'shop', category, search, filter };
  }

  if (pathname.startsWith('/product/')) {
    const slug = decodeURIComponent(pathname.slice('/product/'.length));
    if (slug) return { page: 'product', slug };
  }

  if (pathname === '/checkout') {
    return { page: 'checkout' };
  }

  if (pathname === '/account') {
    const tabParam = params.get('tab');
    const tab =
      tabParam === 'profile' ||
      tabParam === 'orders' ||
      tabParam === 'paysmallsmall' ||
      tabParam === 'wishlist' ||
      tabParam === 'addresses' ||
      tabParam === 'payments'
        ? tabParam
        : undefined;
    return { page: 'account', tab };
  }

  if (pathname === '/admin') {
    return { page: 'admin' };
  }

  return { page: 'home' };
}

function AppShell() {
  const { toast } = useStore();
  const [route, setRoute] = useState<AppRoute>(() => urlToRoute(window.location));
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const navigate = (next: AppRoute) => {
    const targetUrl = routeToUrl(next);
    const currentUrl = window.location.pathname + window.location.search;
    if (targetUrl !== currentUrl) {
      window.history.pushState({ route: next }, '', targetUrl);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Ensure initial history state reflects current route
    const initialRoute = urlToRoute(window.location);
    window.history.replaceState(
      { route: initialRoute },
      '',
      window.location.pathname + window.location.search
    );

    const handlePopState = () => {
      setRoute(urlToRoute(window.location));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FB] text-[#111318]">
      <Navbar
        route={route}
        navigate={navigate}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      <div className="flex-1">
        {route.page === 'home' && <HomePage navigate={navigate} />}
        {route.page === 'shop' && (
          <ShopPage
            initialCategory={route.category}
            initialSearch={route.search}
            initialFilter={route.filter}
            navigate={navigate}
          />
        )}
        {route.page === 'product' && (
          <ProductDetailPage slug={route.slug} navigate={navigate} />
        )}
        {route.page === 'checkout' && (
          <CheckoutPage
            navigate={navigate}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}
        {route.page === 'account' && (
          <CustomerDashboard
            initialTab={route.tab}
            navigate={navigate}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}
        {route.page === 'admin' && <AdminDashboard />}
      </div>

      <Footer navigate={navigate} />
      <CartDrawer onCheckout={() => navigate({ page: 'checkout' })} />
      <WhatsAppWidget />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      {toast && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-[#0F172A] text-white text-xs font-semibold rounded-xl shadow-xl border border-slate-700"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
