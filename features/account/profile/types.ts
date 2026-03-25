export type OrderStatus = 'delivered' | 'shipped' | 'processing' | 'cancelled';

export interface AddressItem {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  addressLine: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

export interface PaymentMethodItem {
  id: string;
  type: 'credit_card' | 'bank_transfer' | 'ewallet';
  label: string;
  maskedNumber: string;
  expiry?: string | null;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  code: string;
  createdAt: string;
  total: number;
  status: OrderStatus;
  itemsCount: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  discountPercentage: number;
  imageUrl: string | null;
}

export interface ReviewItem {
  id: string;
  productName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface NotificationPreference {
  orderUpdates: boolean;
  promotions: boolean;
  newsletter: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  bio: string | null;
  status: string;
  phoneVerifiedAt: String | Date;
  points: string;
  updatedAt: string;
  role: string;
  createdAt: string;
  balance: number | null;
  joinedAt: string;
  stats: {
    totalOrders: number;
    totalSpent: number;
    activeVouchers: number;
    wishlistCount: number;
  };
  addresses: AddressItem[];
  paymentMethods: PaymentMethodItem[];
  recentOrders: OrderItem[];
  wishlist: WishlistItem[];
  reviews: ReviewItem[];
  notificationPreferences: NotificationPreference;
}
