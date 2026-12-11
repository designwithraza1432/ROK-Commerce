import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ChevronRight, ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { ContactSubmission, PageRoute } from '../types/store';
import { validateContactForm } from '../utils/storeLogic';
import { EASE_SETTLE, RevealSection, VIEWPORT_CONFIG } from './MotionPrimitives';
import { TrustStrip } from './TrustStrip';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<ContactSubmission>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactSubmission, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showLargeMap, setShowLargeMap] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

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
          <span className="text-gray-400">Contact</span>
        </nav>
      </div>

      {/* Get In Touch Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        <RevealSection>
          <h1 className="text-4xl font-extrabold text-[#0A0A0A] tracking-tight mb-10">
            Get In Touch
          </h1>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Store Info Column */}
          <motion.div
            initial={{ opacity: 0.92, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.4, ease: EASE_SETTLE }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[16px] text-[#111827] leading-relaxed">
              We would love to hear from you! We’re open daily Monday through Friday from 9am - 5pm
              CST.
            </p>

            <div className="space-y-1.5 pt-1">
              <h2 className="text-[16px] font-bold text-[#111827]">Address</h2>
              <p className="text-[13.5px] text-gray-700">
                H.no L1081 Sector 5D Surjani Towm karachi
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="text-[16px] font-bold text-[#111827] mb-1">Contact Us</h2>
                <a
                  href="tel:03168062212"
                  className="text-[13.5px] text-gray-700 hover:text-[#1F55FE] tabular-nums"
                >
                  03168062212
                </a>
              </div>
              <div>
                <h2 className="text-[16px] font-bold text-[#111827] mb-1">Email Us</h2>
                <a
                  href="mailto:rokcommerce.pk@gmail.com"
                  className="text-[13.5px] text-gray-700 hover:text-[#1F55FE]"
                >
                  rokcommerce.pk@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form Column */}
          <motion.div
            initial={{ opacity: 0.92, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.4, ease: EASE_SETTLE }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Name*
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Name*"
                  className={`w-full h-12 px-4 rounded-md border text-[13.5px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#1F55FE] transition-colors ${
                    errors.name ? 'border-[#EE1D23]' : 'border-gray-200'
                  }`}
                />
                {errors.name && <p className="text-xs text-[#EE1D23] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  Phone*
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone*"
                  className={`w-full h-12 px-4 rounded-md border text-[13.5px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#1F55FE] transition-colors ${
                    errors.phone ? 'border-[#EE1D23]' : 'border-gray-200'
                  }`}
                />
                {errors.phone && <p className="text-xs text-[#EE1D23] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email*
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email*"
                  className={`w-full h-12 px-4 rounded-md border text-[13.5px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#1F55FE] transition-colors ${
                    errors.email ? 'border-[#EE1D23]' : 'border-gray-200'
                  }`}
                />
                {errors.email && <p className="text-xs text-[#EE1D23] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message*
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Message*"
                  className={`w-full p-4 rounded-md border text-[13.5px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#1F55FE] resize-y transition-colors ${
                    errors.message ? 'border-[#EE1D23]' : 'border-gray-200'
                  }`}
                />
                {errors.message && <p className="text-xs text-[#EE1D23] mt-1">{errors.message}</p>}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3 rounded-full bg-[#1F55FE] hover:bg-[#1440CC] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Send Message
                </motion.button>
                <AnimatePresence>
                  {submitted && (
                    <motion.p
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Message sent! Our Karachi support team will reply shortly.</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Interactive Surjani Town Karachi Sector 5D Map */}
        <RevealSection className="mt-12 relative rounded-md overflow-hidden border border-gray-200 bg-[#E5E7EB]">
          <img
            src="/images/banners/contact-map.png"
            alt="Map showing Sector 5D Surjani Town, Karachi"
            className="w-full h-[320px] sm:h-[420px] object-cover object-center"
          />

          <div className="absolute bottom-3 right-3 flex flex-wrap items-center gap-2">
            <motion.a
              whileHover={{ y: -1 }}
              href="https://www.google.com/maps/search/?api=1&query=Sector+5D+Surjani+Town+Karachi"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/95 hover:bg-white rounded px-3 py-1.5 shadow text-[11.5px] font-semibold text-[#1F55FE] inline-flex items-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Directions</span>
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowLargeMap(true)}
              className="bg-white/95 hover:bg-white rounded px-3 py-1.5 shadow text-[11.5px] font-semibold text-[#111827] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#EE1D23]" />
              <span>View Larger Map</span>
              <ExternalLink className="w-3 h-3 text-gray-500" />
            </motion.button>
          </div>
        </RevealSection>
      </section>

      {/* Larger Map Modal */}
      <AnimatePresence>
        {showLargeMap && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Surjani Town Karachi Location Map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setShowLargeMap(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              className="bg-white rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#111827]">
                    ROK Commerce — Sector 5D Surjani Town, Karachi
                  </h3>
                  <p className="text-xs text-gray-500">H.no L1081 Sector 5D Surjani Town, Karachi</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLargeMap(false)}
                  className="px-3 py-1.5 rounded-md bg-gray-100 hover:bg-gray-200 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
              <img
                src="/images/banners/contact-map.png"
                alt="Enlarged map of Sector 5D Surjani Town, Karachi"
                className="w-full max-h-[75vh] object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Trust Band */}
      <TrustStrip variant="band" />
    </div>
  );
};
