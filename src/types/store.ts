export type PageRoute = 'home' | 'shop' | 'about' | 'contact' | 'blogs' | 'faqs';

export type CategoryName =
  | 'All Categories'
  | 'Electronics'
  | 'Fashion & Apparel'
  | 'Health & Beauty'
  | 'Home & Living'
  | 'Toys & Hobbies'
  | 'Automotive & Tools'
  | 'Smart Projectors';

export type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'discount-desc';

export type ShopViewMode = 'list' | 'grid-2' | 'grid-3' | 'grid-4';

export interface Product {
  id: string;
  title: string;
  shortTitle?: string;
  image: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number; // 0 to 5
  reviewCount: number;
  isNew: boolean;
  category: Exclude<CategoryName, 'All Categories'>;
  sections: Array<'trending' | 'electronics' | 'health'>;
  archiveMonth: string;
  tags: string[];
  description: string;
  highlights: string[];
  sku: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
  items: Array<{
    productId: string;
    title: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
}

export interface ReviewItem {
  id: string;
  rating: number;
  quote: string;
  productName?: string;
  productThumb?: string;
  price?: string;
  originalPrice?: string;
  customerCity?: string;
}

export interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactSubmission {
  name: string;
  phone: string;
  email: string;
  message: string;
}
