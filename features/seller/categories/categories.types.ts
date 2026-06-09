export type Category = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
};
export type CreateCategoryData = {
  name: string;
  slug?: string | null;
};
export type ResponseCategory = {
  id: string;
  name: string;
  slug: string | null;
  createdAt: string;
  updatedAt: string;
};
export type UpdateCategoryData = {
  id: string;
  name: string;
  slug?: string | null;
};
