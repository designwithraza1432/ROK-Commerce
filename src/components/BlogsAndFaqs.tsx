import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { BLOG_POSTS, FAQS } from '../data/catalog';
import type { PageRoute } from '../types/store';
import { EASE_SETTLE, RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { TrustStrip } from './TrustStrip';

export const BlogsPage: React.FC<{ onNavigate: (page: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_POSTS[0].id);

  return (
    <div className="bg-white">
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
          <span className="text-gray-400">Blogs</span>
        </nav>
      </div>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        <RevealSection className="mb-10">
          <h1 className="text-4xl font-extrabold text-[#0A0A0A] tracking-tight mb-3">
            ROK Commerce Journal
          </h1>
          <p className="text-[14.5px] text-gray-600 max-w-2xl">
            Product guides, smart-home tips, and buying checklists from our Karachi team.
          </p>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post) => {
            const isOpen = expandedId === post.id;
            return (
              <StaggerItem key={post.id}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="bg-white rounded-xl border border-gray-200/80 shadow-[0_4px_18px_rgba(15,23,42,0.04)] hover:shadow-md transition-shadow p-6 flex flex-col justify-between h-full"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1F55FE]">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-[18px] font-bold text-[#111827] leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-[13.5px] text-gray-600 leading-relaxed">{post.excerpt}</p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_SETTLE }}
                          className="pt-3 border-t border-gray-100 space-y-2.5 text-[13.5px] text-gray-700 leading-relaxed"
                        >
                          {post.content.map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : post.id)}
                      className="text-[13px] font-semibold text-[#1F55FE] hover:underline cursor-pointer"
                    >
                      {isOpen ? 'Show Less' : 'Read Article'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('shop')}
                      className="text-[12.5px] font-medium text-gray-600 hover:text-[#111827] cursor-pointer"
                    >
                      Browse Products →
                    </button>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      <TrustStrip variant="band" />
    </div>
  );
};

export const FaqsPage: React.FC<{ onNavigate: (page: PageRoute) => void }> = ({ onNavigate }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <div className="bg-white">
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
          <span className="text-gray-400">FAQs</span>
        </nav>
      </div>

      <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        <RevealSection>
          <h1 className="text-4xl font-extrabold text-[#0A0A0A] tracking-tight mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-[14.5px] text-gray-600 mb-8">
            Everything you need to know about Cash on Delivery, shipping across Pakistan, refunds,
            and warranty coverage.
          </p>
        </RevealSection>

        <StaggerGrid className="space-y-3" staggerDelay={0.05}>
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <StaggerItem key={faq.id}>
                <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-bold text-[15px] text-[#111827] hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#1F55FE] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE_SETTLE }}
                        className="px-6 pb-5 text-[14px] text-gray-600 leading-relaxed border-t border-gray-100 pt-3"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <RevealSection className="mt-8 rounded-xl bg-[#F5F7FA] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-[#111827] text-[16px]">Still have a question?</h2>
            <p className="text-[13.5px] text-gray-600">
              Reach our Karachi team directly at 03168062212 or send a message.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('contact')}
            className="px-6 py-2.5 rounded-full bg-[#1F55FE] hover:bg-[#1440CC] text-white text-[13.5px] font-semibold cursor-pointer shrink-0"
          >
            Contact Us
          </motion.button>
        </RevealSection>
      </section>

      <TrustStrip variant="band" />
    </div>
  );
};
