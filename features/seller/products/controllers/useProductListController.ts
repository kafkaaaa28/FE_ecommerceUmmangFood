'use client';

import { useMemo, useState } from 'react';
import { useDeleteProduct } from '../hooks/use-products';
import { DEFAULT_PRODUCT_LIST_FILTERS, filterProducts } from '../lib/products.filters';
import type { ProductStatusFilter } from '../lib/products.filters';
import type { Product } from '../types/products.types';
import { useUpdateProductController } from './UpdateProductController';

export function useProductListController(products: Product[]) {
  const [filters, setFilters] = useState(DEFAULT_PRODUCT_LIST_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [openDeleteProduct, setOpenDeleteProduct] = useState(false);
  const clearSelectedProduct = () => setSelectedProduct(null);

  const updateProductController = useUpdateProductController(selectedProduct, {
    onUpdated: clearSelectedProduct,
  });
  const deleteMutation = useDeleteProduct();

  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters, products]);

  const setSearchTerm = (searchTerm: string) => {
    setFilters((current) => ({
      ...current,
      searchTerm,
    }));
  };

  const setCategoryFilter = (categoryId: string) => {
    setFilters((current) => ({
      ...current,
      categoryId,
    }));
  };

  const setStatusFilter = (status: ProductStatusFilter) => {
    setFilters((current) => ({
      ...current,
      status,
    }));
  };

  const openEditProduct = (product: Product) => {
    setSelectedProduct(product);
    updateProductController.setEditOpen(true);
  };

  const openDeleteProductDialog = (product: Product) => {
    setSelectedProduct(product);
    setOpenDeleteProduct(true);
  };

  const handleEditOpenChange = (open: boolean) => {
    updateProductController.setEditOpen(open);

    if (!open) {
      clearSelectedProduct();
    }
  };

  const handleDeleteOpenChange = (open: boolean) => {
    setOpenDeleteProduct(open);

    if (!open) {
      clearSelectedProduct();
    }
  };

  const confirmDeleteProduct = () => {
    if (!selectedProduct) {
      return;
    }

    deleteMutation.mutate(selectedProduct.id, {
      onSuccess: () => {
        setOpenDeleteProduct(false);
        clearSelectedProduct();
      },
    });
  };

  return {
    deleteMutation,
    filteredProducts,
    filters,
    openDeleteProduct,
    selectedProduct,
    setCategoryFilter,
    setSearchTerm,
    setStatusFilter,
    updateProductController,
    handleDeleteOpenChange,
    handleEditOpenChange,
    onDeleteProduct: openDeleteProductDialog,
    onEditProduct: openEditProduct,
    onConfirmDeleteProduct: confirmDeleteProduct,
  };
}
