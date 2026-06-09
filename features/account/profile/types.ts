export type OrderStatus = 'delivered' | 'shipped' | 'processing' | 'cancelled';
export type UserByIdResponse = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: string;
  status: string;
};
export type UserProfileResponse = {
  id: string;
  updatedAt: Date;
  phone: string | null;
  name: string | null;
  email: string;
  image: string | null;
  imagePublicId: string | null;
  phoneVerifiedAt: Date | null;
  role: string;
  status: string;
  createdAt: Date;
};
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
  image: string | null;
  status: string;
  phoneVerifiedAt: string | Date | null;
  updatedAt: string;
  role: string;
  createdAt: string;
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
