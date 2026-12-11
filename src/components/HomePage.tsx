import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Headphones, Star } from 'lucide-react';
import { HOME_REVIEWS, PRODUCTS } from '../data/catalog';
import type { CategoryName, PageRoute, Product } from '../types/store';
import {
  EASE_SETTLE,
  RevealSection,
  StaggerGrid,
  StaggerItem,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';
import { ProductCard } from './ProductCard';
import { TrustStrip } from './TrustStrip';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (cat: CategoryName) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: Set<string>;
}

const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'Next-Level Entertainment at Your Fingertips.',
    headline: 'Turn Any Space into a Home Theater.',
    description:
      'Discover the power of compact entertainment with our portable projector and controller combo — perfect for movies, gaming, and on-the-go fun with seamless connectivity.',
    ctaLabel: 'Shop Now',
    category: 'Smart Projectors' as CategoryName,
    image: '/images/banners/hero-projector.png',
    bgStyle: 'linear-gradient(125deg, #1E54FF 0%, #2B7AFF 48%, #3BD1FF 100%)',
  },
  {
    id: 'slide-2',
    kicker: 'Flash Tech & Power Deals Across Pakistan.',
    headline: 'Power Up Every Room & Daily Routine.',
    description:
      'From 20,000mAh SwiftCharge power banks and dual-band Wi-Fi adapters to smart kitchen appliances — all backed by Cash on Delivery.',
    ctaLabel: 'Shop Electronics',
    category: 'Electronics' as CategoryName,
    image: '/images/banners/promo-3.png',
    bgStyle: 'linear-gradient(125deg, #0D3FE8 0%, #1F55FE 55%, #2D9CFF 100%)',
  },
  {
    id: 'slide-3',
    kicker: 'Health, Wellness & Everyday Essentials.',
    headline: 'Smart Living Made Simple & Affordable.',
    description:
      'Shop automatic blood pressure monitors, insulated floral tumblers, portable juicers, and home organization essentials with 7-day refunds.',
    ctaLabel: 'Explore Deals',
    category: 'Health & Beauty' as CategoryName,
    image: '/images/banners/promo-2.png',
    bgStyle: 'linear-gradient(125deg, #1648F0 0%, #1F55FE 50%, #37B5FF 100%)',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = HERO_SLIDES[slideIdx];

  const trendingProducts = PRODUCTS.filter((p) => p.sections.includes('trending')).slice(0, 5);
  const electronicsProducts = [
    PRODUCTS.find((p) => p.id === 'mercusys-mw300re'),
    PRODUCTS.find((p) => p.id === 'silver-crest-stove'),
    PRODUCTS.find((p) => p.id === '6-blade-juicer'),
    PRODUCTS.find((p) => p.id === 'atta-dough-maker'),
    PRODUCTS.find((p) => p.id === 'national-masala-grinder'),
  ].filter((p): p is Product => Boolean(p));
  const healthProducts = PRODUCTS.filter((p) => p.sections.includes('health')).slice(0, 5);

  const handleOpenCategory = (cat: CategoryName) => {
    onSelectCategory(cat);
    onNavigate('shop');
  };

  return (
    <div className="bg-white pb-12 overflow-x-clip">
      {/* 1. Hero Banner Carousel */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative">
        <div
          className="relative rounded-[18px] overflow-hidden min-h-[360px] md:min-h-[420px] flex items-center shadow-[0_12px_36px_rgba(31,85,254,0.18)]"
          style={{ background: currentSlide.bgStyle }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_SETTLE }}
              className="w-full h-full flex items-center relative"
            >
              {/* Right visual graphic seamlessly blended with gentle float */}
              <motion.div
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.48, ease: EASE_SETTLE }}
                className="hidden md:block absolute inset-y-0 right-0 w-[56%] pointer-events-none"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 18%, #000 36%)',
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 18%, #000 36%)',
                }}
              >
                <motion.img
                  src={currentSlide.image}
                  alt={currentSlide.headline}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>

              {/* Left Copy */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: EASE_SETTLE }}
                className="relative z-10 max-w-[600px] px-8 sm:px-14 lg:px-20 py-10 space-y-4"
              >
                <p className="text-[14px] sm:text-[15.5px] font-medium text-white/95">
                  {currentSlide.kicker}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.14] tracking-tight text-balance">
                  {currentSlide.headline}
                </h1>
                <p className="text-[13.5px] sm:text-[14.5px] text-white/90 leading-relaxed max-w-[490px]">
                  {currentSlide.description}
                </p>
                <div className="pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleOpenCategory(currentSlide.category)}
                    className="bg-white text-[#111827] hover:bg-blue-50 font-semibold text-[13.5px] px-7 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    {currentSlide.ctaLabel}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Carousel Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to hero slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'bg-white scale-110' : 'bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Left & Right Carousel Arrows */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Previous slide"
          onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          className="hidden sm:flex absolute left-1 lg:left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gray-400/75 hover:bg-gray-700 text-white items-center justify-center shadow transition-colors cursor-pointer z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next slide"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          className="hidden sm:flex absolute right-1 lg:right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gray-400/75 hover:bg-gray-700 text-white items-center justify-center shadow transition-colors cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </section>

      {/* 2. 4-Column Trust Strip Card */}
      <TrustStrip variant="card" />

      {/* 3. 3-Column Promotional Banners */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StaggerItem>
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              onClick={() => handleOpenCategory('Smart Projectors')}
              className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer block text-left"
            >
              <img
                src="/images/banners/promo-1.png"
                alt="Big Screen Bigger Experience - Shop Smart Projectors"
                className="w-full h-auto object-cover"
              />
            </motion.button>
          </StaggerItem>
          <StaggerItem>
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              onClick={() => handleOpenCategory('Electronics')}
              className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer block text-left"
            >
              <img
                src="/images/banners/promo-2.png"
                alt="Power Up Your Life - Shop Tech Accessories"
                className="w-full h-auto object-cover"
              />
            </motion.button>
          </StaggerItem>
          <StaggerItem>
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              onClick={() => handleOpenCategory('All Categories')}
              className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer block text-left"
            >
              <img
                src="/images/banners/promo-3.png"
                alt="Upgrade Today Pay Less - Start Saving"
                className="w-full h-auto object-cover"
              />
            </motion.button>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* 4. Trending / Featured 5-Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {trendingProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 5. 2-Column Flash Sale Banners */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.button
            type="button"
            initial={{ opacity: 0.92, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_SETTLE }}
            onClick={() => handleOpenCategory('Smart Projectors')}
            className="rounded-xl overflow-hidden border border-dashed border-blue-200 hover:shadow-md transition-shadow cursor-pointer block"
          >
            <img
              src="/images/banners/flash-1.png"
              alt="Flash Sale Upto 30% Off on Selected Items"
              className="w-full h-auto object-cover"
            />
          </motion.button>
          <motion.button
            type="button"
            initial={{ opacity: 0.92, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_SETTLE }}
            onClick={() => handleOpenCategory('All Categories')}
            className="rounded-xl overflow-hidden border border-dashed border-blue-200 hover:shadow-md transition-shadow cursor-pointer block"
          >
            <img
              src="/images/banners/flash-2.png"
              alt="Flash Sale Upto 30% Off Projectors & Controllers"
              className="w-full h-auto object-cover"
            />
          </motion.button>
        </div>
      </section>

      {/* 6. Electronics & Projectors Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <RevealSection className="flex items-center justify-between border-b border-gray-100 pb-3 mb-6">
          <h2 className="text-[20px] font-bold text-[#111827]">
            <span className="text-[#1F55FE]">Electronics</span> &amp; Projectors
          </h2>
          <button
            type="button"
            onClick={() => handleOpenCategory('Electronics')}
            className="text-[13px] font-semibold text-[#1F55FE] hover:underline cursor-pointer"
          >
            Lastest
          </button>
        </RevealSection>
        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {electronicsProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 7. Health & Beauty Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <RevealSection className="flex items-center justify-between border-b border-gray-100 pb-3 mb-6">
          <h2 className="text-[20px] font-bold text-[#111827]">
            <span className="text-[#1F55FE]">Health</span> &amp; Beauty
          </h2>
          <button
            type="button"
            onClick={() => handleOpenCategory('Health & Beauty')}
            className="text-[13px] font-semibold text-[#1F55FE] hover:underline cursor-pointer"
          >
            Trending
          </button>
        </RevealSection>
        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {healthProducts.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 8. Weekend Sale 30% OFF Full-Width Banner */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <RevealSection>
          <div
            className="relative rounded-[18px] overflow-hidden min-h-[340px] md:min-h-[420px] flex items-center justify-between px-8 sm:px-14 lg:px-20 py-10"
            style={{
              background: 'linear-gradient(125deg, #276BFF 0%, #4FB2FF 55%, #92E7FF 100%)',
            }}
          >
            <div className="relative z-10 max-w-[520px] space-y-3">
              <p className="text-[16px] sm:text-[18px] italic font-medium text-white/95">
                Weekend Sale 30% OFF
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15]">
                Seamless Connection
                <br />
                Superior Sound
              </h2>
              <div className="pt-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleOpenCategory('All Categories')}
                  className="bg-white text-[#111827] hover:bg-blue-50 font-semibold text-[13.5px] px-7 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Shop Now
                </motion.button>
              </div>
            </div>

            {/* Crisp Audio & Smart Speaker Graphic Showcase */}
            <div className="hidden md:flex items-center justify-center relative pr-6">
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-64 h-64 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-2xl"
              >
                <div className="w-48 h-48 rounded-full bg-white/20 flex flex-col items-center justify-center text-white text-center p-4">
                  <Headphones className="w-20 h-20 stroke-[1.5] drop-shadow-md mb-2" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                    Wireless Audio &amp; Speakers
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 9. Based on 5,324 reviews */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <RevealSection>
          <h2 className="text-[20px] font-bold text-[#111827] mb-6">
            <span className="text-[#1F55FE] underline decoration-[#1F55FE] underline-offset-4">
              Based
            </span>{' '}
            on 5,324 reviews
          </h2>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_REVIEWS.map((review) => (
            <StaggerItem key={review.id}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: EASE_SETTLE }}
                className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] transition-shadow p-6 space-y-3 h-full"
              >
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>
                <p className="text-[13.5px] font-semibold text-[#111827] leading-relaxed">
                  {review.quote}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
};
