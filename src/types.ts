export interface Product {
  id: string;
  brand: string;
  title: string;
  category: 'women' | 'beauty' | 'accessories' | 'footwear' | 'bags' | 'hair-accessories' | 'jewellery';
  subCategory?: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  sizes?: string[];
  colors?: string[];
  tags: string[];
  isLuxury?: boolean;
  instagramStoreId?: string; // If product belongs to an Instagram brand
}

export interface InstagramStore {
  id: string;
  name: string;
  handle: string;
  logo: string;
  description: string;
  followers: string;
  category: string;
  rating: number;
  reviewsCount: number;
  featuredProducts: string[]; // Product IDs
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'ordered' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';
  trackingHistory: {
    state: 'ordered' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';
    time: string;
    description: string;
  }[];
  shippingAddress: {
    fullName: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
  };
  paymentMethod: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  addresses: {
    id: string;
    fullName: string;
    tag: 'Home' | 'Work' | 'Other';
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
    isDefault?: boolean;
  }[];
  savedCards: {
    id: string;
    cardType: string;
    cardNumber: string;
    cardHolder: string;
    expiryDate: string;
  }[];
}

export interface StylistMessage {
  id: string;
  sender: 'user' | 'stylist';
  text: string;
  suggestedProductIds?: string[];
}
