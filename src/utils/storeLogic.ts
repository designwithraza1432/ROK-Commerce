import type {
  CartItem,
  CategoryName,
  ContactSubmission,
  Product,
  SortOption,
} from '../types/store';

export const MIN_STORE_PRICE = 728;
export const MAX_STORE_PRICE = 39130;
export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_COD_FEE = 200;

export function formatPKR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `Rs ${safeAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export interface ProductFilterOptions {
  searchQuery?: string;
  category?: CategoryName;
  maxPrice?: number;
  minPrice?: number;
  archiveMonth?: string | null;
  tag?: string | null;
  sortBy?: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  options: ProductFilterOptions = {}
): Product[] {
  const {
    searchQuery = '',
    category = 'All Categories',
    minPrice = MIN_STORE_PRICE,
    maxPrice = MAX_STORE_PRICE,
    archiveMonth = null,
    tag = null,
    sortBy = 'default',
  } = options;

  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (category && category !== 'All Categories' && product.category !== category) {
      return false;
    }
    if (product.price < minPrice || product.price > maxPrice) {
      return false;
    }
    if (archiveMonth && product.archiveMonth !== archiveMonth) {
      return false;
    }
    if (tag && !product.tags.includes(tag)) {
      return false;
    }
    if (q) {
      const haystack = `${product.title} ${product.category} ${product.description} ${product.sku}`.toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'discount-desc':
      sorted.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    case 'default':
    default:
      break;
  }

  return sorted;
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): { items: T[]; currentPage: number; totalPages: number } {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
  };
}

export function calculateCartSummary(cart: CartItem[]): {
  itemCount: number;
  subtotal: number;
  savings: number;
  shippingFee: number;
  total: number;
} {
  let itemCount = 0;
  let subtotal = 0;
  let savings = 0;

  for (const entry of cart) {
    const qty = Math.max(0, Math.floor(entry.quantity));
    itemCount += qty;
    subtotal += entry.product.price * qty;
    const unitSavings = Math.max(0, entry.product.originalPrice - entry.product.price);
    savings += unitSavings * qty;
  }

  const shippingFee =
    subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_COD_FEE;

  return {
    itemCount,
    subtotal,
    savings,
    shippingFee,
    total: subtotal + shippingFee,
  };
}

export function validateContactForm(
  form: ContactSubmission
): Partial<Record<keyof ContactSubmission, string>> {
  const errors: Partial<Record<keyof ContactSubmission, string>> = {};
  if (!form.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.message.trim().length < 5) {
    errors.message = 'Please enter a message (at least 5 characters).';
  }
  return errors;
}

export function validateCheckoutForm(fields: {
  customerName: string;
  phone: string;
  city: string;
  address: string;
}): Partial<Record<'customerName' | 'phone' | 'city' | 'address', string>> {
  const errors: Partial<Record<'customerName' | 'phone' | 'city' | 'address', string>> = {};
  if (!fields.customerName.trim()) {
    errors.customerName = 'Full name is required.';
  }
  if (fields.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Enter a valid Pakistani mobile number (e.g. 03168062212).';
  }
  if (!fields.city.trim()) {
    errors.city = 'City is required.';
  }
  if (fields.address.trim().length < 8) {
    errors.address = 'Please enter your complete street/sector delivery address.';
  }
  return errors;
}
