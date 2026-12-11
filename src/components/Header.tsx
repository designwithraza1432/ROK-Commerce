import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Heart,
  LayoutGrid,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { STORE_CATEGORIES } from '../data/catalog';
import type { CategoryName, PageRoute, Product } from '../types/store';
import { formatPKR } from '../utils/storeLogic';
import { RokLogo } from './RokLogo';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  selectedCategory: CategoryName;
  onSelectCategory: (cat: CategoryName) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const SocialIconsRow: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
  const dim = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSize = size === 'sm' ? 13 : 15;
  return (
    <div className="flex items-center gap-2 shrink-0">
      <a
        href="#facebook"
        onClick={(e) => e.preventDefault()}
        aria-label="ROK Commerce on Facebook"
        className={`${dim} rounded-full bg-[#1877F2] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity`}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </a>
      <a
        href="#instagram"
        onClick={(e) => e.preventDefault()}
        aria-label="ROK Commerce on Instagram"
        className={`${dim} rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity`}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="#tiktok"
        onClick={(e) => e.preventDefault()}
        aria-label="ROK Commerce on TikTok"
        className={`${dim} rounded-full bg-[#FE2C55] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity`}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.28a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.78a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-.85-.21Z" />
        </svg>
      </a>
      <a
        href="#youtube"
        onClick={(e) => e.preventDefault()}
        aria-label="ROK Commerce on YouTube"
        className={`${dim} rounded-full bg-[#111111] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity`}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81ZM10 15.25V8.75L15.6 12 10 15.25Z" />
        </svg>
      </a>
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  selectedCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onSelectProduct,
  products,
}) => {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const catDropdownRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Products' },
    { id: 'blogs', label: 'Blogs' },
    { id: 'about', label: 'About' },
    { id: 'faqs', label: 'Faqs' },
    { id: 'contact', label: 'Contact' },
  ];

  const quickSuggestions =
    searchQuery.trim().length > 0
      ? products
          .filter((p) =>
            `${p.title} ${p.category}`.toLowerCase().includes(searchQuery.trim().toLowerCase())
          )
          .slice(0, 5)
      : [];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="w-full bg-white lg:sticky lg:top-0 z-40 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
      {/* 1. Top Dark Utility Bar (#333333) */}
      <div className="bg-[#333333] text-white text-[12px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 overflow-hidden">
            <a
              href="mailto:rokcommerce.pk@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-white/90 shrink-0" />
              <span className="truncate">rokcommerce.pk@gmail.com</span>
            </a>
            <span className="text-white/35 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href="tel:03168062212"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-white/90 shrink-0" />
              <span>03168062212</span>
            </a>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="hover:text-blue-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              FAQs
            </button>
            <span className="text-white/35" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-blue-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main White Header Row (Logo, Search, Cart/Wishlist/Account) */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-2 gap-y-3 sm:gap-4">
          {/* Logo + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-1.5 -ml-1.5 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F55FE] rounded-md"
              aria-label="ROK Commerce Home"
            >
              <RokLogo variant="blue" className="scale-[0.88] sm:scale-100 origin-left" />
            </button>
          </div>

          {/* Search Pill Bar */}
          <div ref={searchBoxRef} className="relative order-3 lg:order-2 w-full lg:max-w-[540px] xl:max-w-[600px]">
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center bg-[#F7F8FA] border border-[#E5E7EB] rounded-full px-5 h-11 focus-within:border-[#1F55FE] focus-within:bg-white transition-colors"
            >
              <label htmlFor="header-product-search" className="sr-only">
                Search products
              </label>
              <input
                id="header-product-search"
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Enter product name to search"
                className="w-full bg-transparent text-[13.5px] text-gray-800 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="ml-2 text-gray-600 hover:text-[#1F55FE] transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <AnimatePresence>
              {searchFocused && quickSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 right-0 top-[48px] bg-white rounded-xl border border-gray-200 shadow-xl py-2 z-50"
                >
                  {quickSuggestions.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSelectProduct(product);
                      }}
                      className="w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 text-left cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-10 h-10 object-contain rounded border border-gray-100 bg-white shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-medium text-gray-900 truncate">{product.title}</p>
                        <p className="text-[12px] font-semibold text-[#EE1D23] tabular-nums">
                          {formatPKR(product.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setSearchFocused(false);
                      onSearchSubmit(searchQuery);
                    }}
                    className="w-full px-4 pt-2 pb-1 text-xs font-semibold text-[#1F55FE] hover:underline text-center border-t border-gray-100 mt-1 cursor-pointer"
                  >
                    View all results in Shop →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right User Actions (My Cart, My Wishlist, My Account) */}
          <div className="order-2 lg:order-3 flex items-center gap-2 sm:gap-5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              aria-label={`My Cart (${cartCount} items)`}
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-gray-800 hover:text-[#1F55FE] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="relative w-9 h-9 rounded-full border border-gray-200 bg-white inline-flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-gray-700" />
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.75 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  data-testid="cart-badge"
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1F55FE] text-white text-[10px] font-bold inline-flex items-center justify-center tabular-nums"
                >
                  {cartCount}
                </motion.span>
              </span>
              <span className="hidden sm:inline">My Cart</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={onOpenWishlist}
              aria-label={`My Wishlist (${wishlistCount} items)`}
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-gray-800 hover:text-[#1F55FE] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="relative w-9 h-9 rounded-full border border-gray-200 bg-white inline-flex items-center justify-center">
                <Heart className="w-4 h-4 text-gray-700" />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.75 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                    className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EE1D23] text-white text-[10px] font-bold inline-flex items-center justify-center tabular-nums"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </span>
              <span className="hidden sm:inline">My Wishlist</span>
            </motion.button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="My Account"
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-gray-800 hover:text-[#1F55FE] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="w-9 h-9 rounded-full border border-gray-200 bg-white inline-flex items-center justify-center">
                <User className="w-4 h-4 text-gray-700" />
              </span>
              <span className="hidden sm:inline">My Account</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Desktop Categories & Navigation Bar */}
      <div className="bg-white border-b border-gray-100 hidden lg:block">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            {/* Blue Categories Dropdown Button */}
            <div ref={catDropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={categoriesOpen}
                onClick={() => setCategoriesOpen((prev) => !prev)}
                className="w-[224px] h-10 px-4 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white font-semibold text-[14px] flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white text-[#1F55FE] inline-flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    {selectedCategory === 'All Categories' ? 'Categories' : selectedCategory}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    categoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-[46px] w-[240px] bg-white rounded-xl border border-gray-200 shadow-xl py-2 z-50"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory('All Categories');
                        setCategoriesOpen(false);
                        onNavigate('shop');
                      }}
                      className={`w-full px-4 py-2.5 text-left text-[13.5px] font-medium hover:bg-[#1F55FE]/5 hover:text-[#1F55FE] transition-colors cursor-pointer ${
                        selectedCategory === 'All Categories'
                          ? 'text-[#1F55FE] bg-[#1F55FE]/5 font-semibold'
                          : 'text-gray-700'
                      }`}
                    >
                      All Categories
                    </button>
                    {STORE_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat);
                          setCategoriesOpen(false);
                          onNavigate('shop');
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[13.5px] font-medium hover:bg-[#1F55FE]/5 hover:text-[#1F55FE] transition-colors cursor-pointer ${
                          selectedCategory === cat
                            ? 'text-[#1F55FE] bg-[#1F55FE]/5 font-semibold'
                            : 'text-gray-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Nav Links */}
            <nav aria-label="Main navigation" className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`relative text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 border-b-2 ${
                      isActive
                        ? 'text-[#1F55FE] border-[#1F55FE]'
                        : 'text-[#1F2937] border-transparent hover:text-[#1F55FE]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <SocialIconsRow size="sm" />
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-left text-sm font-semibold ${
                    currentPage === item.id
                      ? 'bg-[#1F55FE] text-white'
                      : 'bg-gray-50 text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {(['All Categories', ...STORE_CATEGORIES] as CategoryName[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      setMobileMenuOpen(false);
                      onNavigate('shop');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border ${
                      selectedCategory === cat
                        ? 'bg-[#1F55FE] text-white border-[#1F55FE]'
                        : 'bg-white text-gray-700 border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
