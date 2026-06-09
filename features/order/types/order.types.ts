export type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'PROCESSING' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED';

export type OrderItem = {
  id: string;
  variantId: string;
  variantName: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  imageUrl: string | null;
};

export type PaymentInfo = {
  snapToken: string | null;
  checkoutUrl: string | null;
};

export type Order = {
  id: string;
  code: string;
  status: OrderStatus;
  subtotal: number;
  shippingFee: number;
  total: number;
  expiresAt: string | null;
  createdAt: string;
  items: OrderItem[];
  payment: PaymentInfo | null;
};

export type CreateOrderInput = {
  items: Array<{ variantId: string; quantity: number }>;
  addressId: string;
  courierCode: string;
  serviceCode: string;
  serviceName: string;
  shippingFee: number;
  shippingEtd?: string;
  notes?: string;
};

export type OrderListResponse = {
  orders: Array<{
    id: string;
    code: string;
    status: OrderStatus;
    total: number;
    _count: { items: number };
    payment: { status: string } | null;
    createdAt: string;
    paidAt: string | null;
  }>;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type SnapTokenResponse = {
  snapToken: string;
  checkoutUrl: string;
};
