import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { ABOUT_REVIEWS } from '../data/catalog';
import type { PageRoute } from '../types/store';
import {
  EASE_SETTLE,
  RevealSection,
  StaggerGrid,
  StaggerItem,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';
import { TrustStrip } from './TrustStrip';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [reviewOffset, setReviewOffset] = useState(0);

  const rotatedReviews = ABOUT_REVIEWS.map(
    (_, idx) => ABOUT_REVIEWS[(idx + reviewOffset) % ABOUT_REVIEWS.length]
  );

  return (
    <div className="bg-white overflow-x-clip">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-gray-500">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-[#111827] font-medium hover:text-[#1F55FE] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-400">About</span>
        </nav>
      </div>

      {/* Hero Heading */}
      <RevealSection className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10">
        <p className="text-[13px] font-medium text-gray-600 mb-3">Welcome to Rok Commerce</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A0A0A] leading-[1.12] tracking-tight max-w-2xl mb-4">
          We make shopping simple, smart, and satisfying.
        </h1>
        <p className="text-[14.5px] text-gray-600 max-w-2xl leading-relaxed">
          Welcome to our electronics store where we believe the latest best products are always
          available in our store with a wide variety of different product categories.
        </p>
      </RevealSection>

      {/* About Our Store 2-Column Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0.92, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.42, ease: EASE_SETTLE }}
            className="flex justify-center"
          >
            <img
              src="/images/about/about-1.png"
              alt="Customer shopping online with headphones and smartphone"
              className="w-full max-w-[420px] aspect-square object-cover rounded-[18px] shadow-sm hover:shadow-md transition-shadow"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.42, ease: EASE_SETTLE }}
            className="space-y-4 max-w-xl"
          >
            <h2 className="text-[28px] sm:text-[32px] font-bold text-[#0A0A0A] tracking-tight">
              About Our Store
            </h2>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              At <strong className="font-bold text-[#111827]">Rok Commerce</strong>, we believe
              online shopping should be simple, smooth, and stress-free. We’re not just another
              e-commerce platform — we’re your reliable partner for everyday needs. From daily
              essentials to special finds, we bring you a carefully selected range of products that
              meet your lifestyle, your budget, and your expectations.
            </p>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              What sets us apart is our commitment to quality, customer service, and fast delivery.
              We’re here to save you time, reduce hassle, and give you the convenience of shopping
              from anywhere, anytime.
            </p>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              With every order, our goal is to create an experience that feels personal, easy, and
              trustworthy — so you can shop confidently and comfortably.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Mission 2-Column Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0.92, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.42, ease: EASE_SETTLE }}
            className="space-y-4 max-w-xl"
          >
            <h2 className="text-[28px] sm:text-[32px] font-bold text-[#0A0A0A] tracking-tight">
              Our mission
            </h2>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              Our mission is to redefine online shopping by putting people first. We aim to create a
              space where everyone — no matter where they are — can access quality products that
              make everyday life easier, smarter, and more joyful.
            </p>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              Every order is carefully checked and packed with attention to detail. Whether you’re
              ordering something for your home, your family, or yourself, we want you to feel
              supported every step of the way.
            </p>
            <p className="text-[14.5px] text-gray-700 leading-relaxed">
              We’re building more than just a digital store — we’re building long-term trust and
              convenience into your everyday life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.42, ease: EASE_SETTLE }}
            className="flex flex-col items-center lg:items-end gap-5"
          >
            <motion.img
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.25 }}
              src="/images/about/about-2.png"
              alt="Smartphone magnetic grip accessory in hand"
              className="w-full max-w-[420px] h-[155px] object-cover rounded-[14px] shadow-sm"
            />
            <motion.img
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.25 }}
              src="/images/about/about-3.png"
              alt="Happy ROK Commerce customer outdoors"
              className="w-full max-w-[420px] h-[200px] object-cover rounded-[14px] shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* 4.8/5 Rating & Customer Reviews Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <RevealSection className="flex flex-col items-center text-center mb-10">
          <motion.div
            initial={{ scale: 0.96, opacity: 0.92 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.36, ease: EASE_SETTLE }}
            className="bg-white rounded-xl border border-gray-100 shadow-[0_6px_26px_rgba(15,23,42,0.08)] px-8 py-4 inline-flex items-center gap-4 mb-5"
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-6 h-6 fill-[#FBBF24] text-[#FBBF24]" />
              ))}
            </div>
            <div className="text-3xl font-extrabold text-[#0A0A0A] tabular-nums">
              4.8<span className="text-lg font-bold text-gray-700">/5</span>
            </div>
          </motion.div>
          <h2 className="text-[18px] font-bold text-[#111827]">
            Don’t take our word for it, here’s what our customers think.
          </h2>
        </RevealSection>

        <div className="relative">
          <StaggerGrid
            key={reviewOffset}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
            staggerDelay={0.045}
            immediate={reviewOffset > 0}
          >
            {rotatedReviews.map((review) => (
              <StaggerItem key={review.id}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="bg-white rounded-xl border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between min-h-[245px] h-full"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                      ))}
                    </div>
                    <p className="text-[13px] font-semibold text-[#111827] leading-relaxed">
                      {review.quote}
                    </p>
                  </div>

                  {review.productThumb && (
                    <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-3">
                      <img
                        src={review.productThumb}
                        alt={review.productName || 'Reviewed product'}
                        className="w-12 h-12 rounded-md object-contain border border-gray-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onNavigate('shop')}
                          className="text-[12px] font-semibold text-[#1F55FE] hover:underline truncate block max-w-full cursor-pointer"
                        >
                          {review.productName}
                        </button>
                        <div className="flex items-baseline gap-1.5 text-[11.5px] tabular-nums mt-0.5">
                          <span className="font-bold text-[#111827]">{review.price}</span>
                          {review.originalPrice && (
                            <span className="text-gray-400 line-through">{review.originalPrice}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Carousel Side Buttons */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Previous customer review"
            onClick={() =>
              setReviewOffset((prev) => (prev - 1 + ABOUT_REVIEWS.length) % ABOUT_REVIEWS.length)
            }
            className="hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-gray-600 hover:text-[#1F55FE] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Next customer review"
            onClick={() => setReviewOffset((prev) => (prev + 1) % ABOUT_REVIEWS.length)}
            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-gray-600 hover:text-[#1F55FE] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* Bottom Trust Band */}
      <TrustStrip variant="band" />
    </div>
  );
};
