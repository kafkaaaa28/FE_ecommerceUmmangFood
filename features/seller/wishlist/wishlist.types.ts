export type WishlistProduct = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  price: number | null;
};

export type WishlistItem = {
  id: string;
  productId: string;
  createdAt: Date | null;
  product: WishlistProduct;
};
