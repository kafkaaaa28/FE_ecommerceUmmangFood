import type { z } from 'zod';
import { cartItemCreateSchema, cartItemDeleteSchema, cartItemUpdateSchema } from './schema/cart.schema';

export type CartItemCreateInput = z.infer<typeof cartItemCreateSchema>;
export type CartItemUpdateInput = z.infer<typeof cartItemUpdateSchema>;
export type CartItemDeleteInput = z.infer<typeof cartItemDeleteSchema>;
export type CartItemProductResponse = {
  id: string;
  name: string;
  slug: string;
  productMedias: {
    id: string;
    url: string;
  }[];
  imageUrl: string | null;
};
export type CartItemVariantResponse = {
  id: string;
  sku: string | null;
  variantName: string | null;
  price: number | null;
  imageUrl: string | null;
  inventory: {
    onHand: number;
    reserved: number;
  } | null;
};
export type CartItemResponse = {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  product: CartItemProductResponse;
  variant: CartItemVariantResponse;
};

export type CartResponse = {
  id: string | null;
  userId: string;
  totalItems: number;
  totalQuantity: number;
  items: CartItemResponse[];
};
