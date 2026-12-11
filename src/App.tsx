import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { X } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { EASE_SETTLE } from './components/MotionPrimitives';
import { BlogsPage, FaqsPage } from './components/BlogsAndFaqs';
import { ContactPage } from './components/ContactPage';
import {
  AccountModal,
  CartDrawer,
  ProductDetailModal,
  WishlistDrawer,
} from './components/DrawersAndModals';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { PRODUCTS, RECENT_PURCHASES } from './data/catalog';
import type { CartItem, CategoryName, OrderRecord, PageRoute, Product } from './types/store';

const STORAGE_KEYS = {
  cart: 'rok_commerce_cart_v1',
  wishlist: 'rok_commerce_wishlist_v1',
  orders: 'rok_commerce_orders_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>('All Categories');

  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, [])
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  // Subtle social-proof recent purchase notification matching About/Contact screenshots
  const [showPurchaseToast, setShowPurchaseToast] = useState(false);
  const [purchaseToastDismissed, setPurchaseToastDismissed] = useState(false);
  const [purchaseToastIdx, setPurchaseToastIdx] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  // Show recent purchase notification after 10s dwell if not dismissed
  useEffect(() => {
    if (purchaseToastDismissed) return;
    const timer = window.setTimeout(() => {
      setShowPurchaseToast(true);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [purchaseToastDismissed]);

  useEffect(() => {
    if (!showPurchaseToast || purchaseToastDismissed) return;
    const interval = window.setInterval(() => {
      setPurchaseToastIdx((i) => (i + 1) % RECENT_PURCHASES.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, [showPurchaseToast, purchaseToastDismissed]);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistSet.has(p.id)),
    [wishlistSet]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, quantity: c.quantity + qty } : c
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const currentPurchase = RECENT_PURCHASES[purchaseToastIdx];

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => navigateTo('shop')}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        products={PRODUCTS}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
          >
            {currentPage === 'home' && (
              <HomePage
                onNavigate={navigateTo}
                onSelectCategory={setSelectedCategory}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistSet}
              />
            )}

            {currentPage === 'shop' && (
              <ShopPage
                onNavigate={navigateTo}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistSet}
              />
            )}

            {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

            {currentPage === 'contact' && <ContactPage onNavigate={navigateTo} />}

            {currentPage === 'blogs' && <BlogsPage onNavigate={navigateTo} />}

            {currentPage === 'faqs' && <FaqsPage onNavigate={navigateTo} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} onSelectCategory={setSelectedCategory} />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistSet.has(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Slide-over Cart & COD Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onBrowseShop={() => navigateTo('shop')}
      />

      {/* Slide-over Wishlist Drawer */}
      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onMoveToCart={(product) => {
          handleAddToCart(product, 1);
          setWishlistOpen(false);
        }}
        onRemove={handleToggleWishlist}
      />

      {/* Account & Order History Modal */}
      <AccountModal
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
      />

      {/* Social Proof Recent Purchase Toast (matches Contact & About screenshot) */}
      <AnimatePresence>
        {showPurchaseToast && !purchaseToastDismissed && currentPurchase && (
          <motion.aside
            key={currentPurchase.productId}
            aria-live="polite"
            initial={{ opacity: 0, x: -24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -24, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_SETTLE }}
            className="hidden sm:flex fixed bottom-4 left-4 z-30 max-w-[330px] rounded-xl overflow-hidden shadow-2xl border border-blue-400/40 bg-gradient-to-r from-[#2A7BF6] to-[#1155FF] text-white items-center gap-3 p-2.5 pr-7"
          >
            <button
              type="button"
              onClick={() => {
                const p = PRODUCTS.find((item) => item.id === currentPurchase.productId);
                if (p) setSelectedProduct(p);
              }}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <img
                src={currentPurchase.image}
                alt={currentPurchase.productName}
                className="w-12 h-12 rounded-lg bg-white object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] text-white/90">
                  Someone in {currentPurchase.city} purchased a
                </p>
                <p className="text-[12px] font-bold leading-tight truncate max-w-[215px]">
                  {currentPurchase.productName}
                </p>
                <p className="text-[10.5px] text-white/80 mt-0.5">{currentPurchase.timeAgo}</p>
              </div>
            </button>
            <button
              type="button"
              aria-label="Dismiss recent purchase notification"
              onClick={() => {
                setPurchaseToastDismissed(true);
                setShowPurchaseToast(false);
              }}
              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

export default App;
