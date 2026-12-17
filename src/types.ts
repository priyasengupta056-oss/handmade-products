export type Category = 'Stationery & Cards' | 'Sculptural Candles' | 'Jewellery & Art' | 'Curated Gift Sets';

export type ProductStatus = 'available' | 'reserved' | 'sold';

export interface Product {
  id: string;
  title: string;
  category: Category;
  priceUSD: number;
  priceINR: number;
  images: string[];
  story: string;
  materials: string[];
  dimensions: string;
  weight: string;
  shippingInfo: string;
  careInstructions: string;
  status: ProductStatus;
  createdAt: string;
  artisanName?: string;
  region?: string;
  isPersonalised?: boolean;
}

export interface CartItem {
  product: Product;
  addedAt: number;
  customNote?: string;
}

export interface Order {
  orderId: string;
  items: Product[];
  totalUSD: number;
  totalINR: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  country: string;
  paymentMethod: string;
  paymentStatus: 'success' | 'pending';
  createdAt: string;
  customNotes?: Record<string, string>;
}

export type LanguageCode = 'en' | 'ja' | 'ko' | 'zh-cn' | 'zh-tw' | 'th' | 'id' | 'vi' | 'bn' | 'hi';

export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'JPY' | 'GBP' | 'SGD' | 'AUD';
