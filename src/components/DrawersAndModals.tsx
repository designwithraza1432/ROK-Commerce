import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { CartItem, OrderRecord, Product } from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  calculateCartSummary,
  formatPKR,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { EASE_SETTLE } from './MotionPrimitives';
import { StarRating } from './ProductCard';

/* 1. Product Quick View / Detail Modal */
interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onBuyNow: (product: Product, qty: number) => void;
  onToggleWishlist: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setQty(1);
    }
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.24, ease: EASE_SETTLE }}
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Image */}
            <div className="bg-white p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
              <img
                src={product.image}
                alt={product.title}
                className="w-full max-w-[300px] aspect-square object-contain"
              />
            </div>

            {/* Right Purchase Module */}
            <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="font-semibold text-[#1F55FE]">{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">SKU: {product.sku}</span>
                </div>

                <h2 className="text-[19px] font-bold text-[#111827] leading-snug pr-6">
                  {product.title}
                </h2>

                <div className="flex items-center gap-2">
                  <StarRating rating={product.rating} />
                  <span className="text-xs text-gray-500 tabular-nums">
                    ({product.reviewCount} reviews)
                  </span>
                </div>

                <div className="flex items-baseline gap-3 pt-1 tabular-nums">
                  <span className="text-[22px] font-extrabold text-[#EE1D23]">
                    {formatPKR(product.price)}
                  </span>
                  <span className="text-[14px] text-gray-400 line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                  <span className="text-[12px] font-bold text-emerald-700">
                    Save {product.discountPercent}%
                  </span>
                </div>

                <p className="text-[13.5px] text-gray-600 leading-relaxed">{product.description}</p>

                <ul className="space-y-1.5 text-[12.5px] text-gray-700 pt-1">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F55FE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-gray-200 rounded-lg h-10">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="px-3 h-full text-gray-600 hover:text-[#111827] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-3 h-full text-gray-600 hover:text-[#111827] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      onAddToCart(product, qty);
                      onClose();
                    }}
                    className="flex-1 h-10 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    onClick={() => onToggleWishlist(product)}
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer ${
                      isWishlisted
                        ? 'border-[#EE1D23] bg-[#EE1D23]/10 text-[#EE1D23]'
                        : 'border-gray-200 text-gray-600 hover:border-[#1F55FE]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </motion.button>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    onBuyNow(product, qty);
                    onClose();
                  }}
                  className="w-full h-10 rounded-lg bg-[#0A0A0A] hover:bg-gray-800 text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Truck className="w-4 h-4" />
                  <span>Order Now — Cash on Delivery</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 2. Cart & COD Checkout Drawer */
interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onBrowseShop,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) {
      setStep('cart');
      setErrors({});
    }
  }, [open]);

  const summary = calculateCartSummary(cart);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateCheckoutForm({ customerName, phone, city, address });
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const order: OrderRecord = {
      orderNumber: `ROK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-PK', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim() || undefined,
      items: cart.map((c) => ({
        productId: c.product.id,
        title: c.product.title,
        quantity: c.quantity,
        unitPrice: c.product.price,
      })),
      subtotal: summary.subtotal,
      shippingFee: summary.shippingFee,
      total: summary.total,
    };
    setErrors({});
    setConfirmedOrder(order);
    onPlaceOrder(order);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/50 flex justify-end"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: EASE_SETTLE }}
            className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#1F55FE]" />
                <h2 className="text-[17px] font-bold text-[#111827]">
                  {step === 'cart'
                    ? `My Cart (${summary.itemCount})`
                    : step === 'checkout'
                    ? 'Cash on Delivery Checkout'
                    : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close cart"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 'confirmed' && confirmedOrder ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, ease: EASE_SETTLE }}
                  className="space-y-5 text-center py-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <PackageCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#111827]">
                      Order #{confirmedOrder.orderNumber} Confirmed!
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Thank you, {confirmedOrder.customerName}. Your Cash on Delivery parcel will
                      ship to {confirmedOrder.city}.
                    </p>
                  </div>
                  <div className="bg-[#F7F8FA] rounded-xl p-4 text-left space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Delivery Address:</span>
                      <span className="font-semibold text-gray-800 text-right max-w-[220px]">
                        {confirmedOrder.address}, {confirmedOrder.city}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Contact Phone:</span>
                      <span className="font-semibold text-gray-800 tabular-nums">
                        {confirmedOrder.phone}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2">
                      <span className="font-bold text-gray-900">COD Amount Payable:</span>
                      <span className="font-extrabold text-[#EE1D23] tabular-nums">
                        {formatPKR(confirmedOrder.total)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      onClose();
                    }}
                    className="w-full h-11 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white font-semibold text-sm cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-[#111827]">Your cart is empty</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Explore our smart projectors, electronics, and everyday deals.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white text-sm font-semibold cursor-pointer"
                  >
                    Shop Products
                  </button>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-4">
                  <div className="rounded-lg bg-[#F5F7FA] border border-gray-200/70 px-4 py-2.5 text-xs text-gray-700">
                    {summary.shippingFee === 0 ? (
                      <span className="font-semibold text-emerald-700">
                        Free nationwide Cash on Delivery unlocked!
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-[#1F55FE] tabular-nums">
                          {formatPKR(FREE_SHIPPING_THRESHOLD - summary.subtotal)}
                        </strong>{' '}
                        more for free COD shipping.
                      </span>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {cart.map(({ product, quantity }) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.2, ease: EASE_SETTLE }}
                        className="flex gap-3.5 pb-4 border-b border-gray-100 items-center"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-16 h-16 rounded-lg object-contain border border-gray-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-semibold text-[#111827] line-clamp-2 leading-snug">
                            {product.title}
                          </p>
                          <p className="text-[13px] font-bold text-[#EE1D23] mt-1 tabular-nums">
                            {formatPKR(product.price)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="inline-flex items-center border border-gray-200 rounded h-7">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${product.title}`}
                                onClick={() => onUpdateQty(product.id, -1)}
                                className="px-2 text-gray-600 hover:text-[#111827] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold tabular-nums">{quantity}</span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${product.title}`}
                                onClick={() => onUpdateQty(product.id, 1)}
                                className="px-2 text-gray-600 hover:text-[#111827] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${product.title}`}
                              onClick={() => onRemoveItem(product.id)}
                              className="text-gray-400 hover:text-[#EE1D23] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.form
                  id="cod-checkout-form"
                  onSubmit={handlePlaceOrder}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: EASE_SETTLE }}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="cod-name" className="block text-xs font-bold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="cod-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Muhammad Ali"
                      className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-[#1F55FE]"
                    />
                    {errors.customerName && (
                      <p className="text-xs text-[#EE1D23] mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cod-phone" className="block text-xs font-bold text-gray-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      id="cod-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03168062212"
                      className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-[#1F55FE]"
                    />
                    {errors.phone && <p className="text-xs text-[#EE1D23] mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="cod-city" className="block text-xs font-bold text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      id="cod-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Karachi"
                      className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-[#1F55FE]"
                    />
                    {errors.city && <p className="text-xs text-[#EE1D23] mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="cod-address" className="block text-xs font-bold text-gray-700 mb-1">
                      Full Delivery Address *
                    </label>
                    <textarea
                      id="cod-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House #, Street, Sector / Area"
                      className="w-full p-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-[#1F55FE]"
                    />
                    {errors.address && (
                      <p className="text-xs text-[#EE1D23] mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cod-notes" className="block text-xs font-bold text-gray-700 mb-1">
                      Delivery Note (Optional)
                    </label>
                    <input
                      id="cod-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Call before arrival"
                      className="w-full h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:border-[#1F55FE]"
                    />
                  </div>
                </motion.form>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && step !== 'confirmed' && (
              <div className="p-6 border-t border-gray-100 bg-[#F9FAFB] space-y-3">
                <div className="space-y-1.5 text-[13px] tabular-nums">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPKR(summary.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>COD Shipping</span>
                    <span>{summary.shippingFee === 0 ? 'Free' : formatPKR(summary.shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-[15px] font-extrabold text-[#111827] pt-1 border-t border-gray-200">
                    <span>Total (Cash on Delivery)</span>
                    <span className="text-[#EE1D23]">{formatPKR(summary.total)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep('checkout')}
                    className="w-full h-11 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Proceed to Cash on Delivery Checkout
                  </motion.button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="px-4 h-11 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      Back
                    </button>
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      form="cod-checkout-form"
                      className="flex-1 h-11 rounded-lg bg-[#1F55FE] hover:bg-[#1440CC] text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Confirm COD Order
                    </motion.button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 3. Wishlist Drawer */
interface WishlistDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onMoveToCart: (product: Product) => void;
  onRemove: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  items,
  onClose,
  onMoveToCart,
  onRemove,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="My Wishlist"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/50 flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: EASE_SETTLE }}
            className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#EE1D23]" />
                <h2 className="text-[17px] font-bold text-[#111827]">
                  My Wishlist ({items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-2">
                  <Heart className="w-10 h-10 text-gray-300 mx-auto" />
                  <p className="font-bold text-[#111827]">Your wishlist is empty</p>
                  <p className="text-sm text-gray-500">
                    Save products you love by clicking the heart icon on any card.
                  </p>
                </div>
              ) : (
                items.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 pb-4 border-b border-gray-100 items-center"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-16 h-16 rounded-lg object-contain border border-gray-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-[#111827] line-clamp-2">
                        {product.title}
                      </p>
                      <p className="text-[13px] font-bold text-[#EE1D23] mt-1 tabular-nums">
                        {formatPKR(product.price)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => onMoveToCart(product)}
                          className="px-3 py-1 rounded bg-[#1F55FE] hover:bg-[#1440CC] text-white text-xs font-semibold cursor-pointer"
                        >
                          Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product)}
                          className="px-2.5 py-1 rounded border border-gray-200 text-xs text-gray-600 hover:text-[#EE1D23] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 4. Account & Order History Modal */
interface AccountModalProps {
  open: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ open, orders, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="My Account"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_SETTLE }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-[#111827]">My ROK Commerce Account</h2>
                <p className="text-xs text-gray-500">Order History &amp; Support Details</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[55vh] overflow-y-auto">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Recent COD Orders ({orders.length})
              </h3>
              {orders.length === 0 ? (
                <div className="bg-[#F7F8FA] rounded-xl p-5 text-center text-sm text-gray-600">
                  No orders placed yet. Every order ships Cash on Delivery across Pakistan!
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="rounded-xl border border-gray-200 p-4 space-y-1.5 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#111827]">Order #{order.orderNumber}</span>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Confirmed (COD)
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {order.createdAt} · {order.city}
                    </p>
                    <div className="flex justify-between text-xs pt-1 border-t border-gray-100 tabular-nums">
                      <span>{order.items.length} item(s)</span>
                      <span className="font-bold text-[#EE1D23]">{formatPKR(order.total)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
              <span>Support: 03168062212</span>
              <span>rokcommerce.pk@gmail.com</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
