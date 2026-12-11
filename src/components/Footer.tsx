import React from 'react';
import { Calendar, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { BLOG_POSTS, STORE_CATEGORIES } from '../data/catalog';
import type { CategoryName, PageRoute } from '../types/store';
import { SocialIconsRow } from './Header';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';
import { RokLogo } from './RokLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (cat: CategoryName) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const quickLinks: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Products', page: 'shop' },
    { label: 'Blogs', page: 'blogs' },
    { label: 'FAQs', page: 'faqs' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <footer className="w-full">
      {/* Main Royal Blue Footer (#1F55FE) */}
      <div className="bg-[#1F55FE] text-white py-14">
        <StaggerGrid className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Contact Column */}
          <StaggerItem className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus:outline-none"
            >
              <RokLogo variant="white" />
            </button>
            <p className="text-[13.5px] leading-relaxed text-white/90 max-w-sm">
              Rok Commerce is your trusted online store for everyday essentials and more — combining
              quality, value, and fast delivery for a seamless shopping experience.
            </p>
            <div className="space-y-2.5 text-[13px] text-white/95 pt-1">
              <a
                href="tel:03168062212"
                className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-white/80 shrink-0" />
                <span>03168062212</span>
              </a>
              <a
                href="mailto:rokcommerce.pk@gmail.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-white/80 shrink-0" />
                <span>rokcommerce.pk@gmail.com</span>
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-white/80 shrink-0" />
                <span>Surjani Town, Karachi, Pakistan</span>
              </p>
            </div>
          </StaggerItem>

          {/* Quick Links Column */}
          <StaggerItem className="lg:col-span-2">
            <h3 className="text-[17px] font-bold pb-2.5 border-b border-white/25 inline-block pr-8 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-white/60" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Blog Column */}
          <StaggerItem className="lg:col-span-3">
            <h3 className="text-[17px] font-bold pb-2.5 border-b border-white/25 inline-block pr-12 mb-4">
              Blog
            </h3>
            <ul className="space-y-4 text-[13px]">
              {BLOG_POSTS.map((post) => (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('blogs')}
                    className="text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-white/95 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-white/80" />
                      <span>{post.date}</span>
                    </div>
                    <p className="text-white/85 group-hover:text-white group-hover:underline leading-snug">
                      {post.title}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Categories Column */}
          <StaggerItem className="lg:col-span-3">
            <h3 className="text-[17px] font-bold pb-2.5 border-b border-white/25 inline-block pr-10 mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {STORE_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(category);
                      onNavigate('shop');
                    }}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-white/60" />
                    <span>{category}</span>
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGrid>
      </div>

      {/* Bottom Dark Copyright Strip (#333333) */}
      <div className="bg-[#333333] text-white/90 py-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <p>
            Copyright 2025. Designed by{' '}
            <span className="font-bold text-white">Designer Insight</span>
          </p>
          <SocialIconsRow size="md" />
        </div>
      </div>
    </footer>
  );
};
