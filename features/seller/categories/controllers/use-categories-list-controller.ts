'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDeleteCategory, useGetCategories } from '../hooks/use-categories';
import { useUpdateCategoryController } from './UpdateCategoriesController';
import type { ResponseCategory } from '../categories.types';

const EMPTY_CATEGORIES: ResponseCategory[] = [];

type UseCategoriesListControllerParams = {
  onOpenCreateCategory: () => void;
};

export const useCategoriesListController = ({ onOpenCreateCategory }: UseCategoriesListControllerParams) => {
  const { data, isLoading, isError } = useGetCategories();
  const [searchInput, setSearchInput] = useState('');
  const [hasEditedSearch, setHasEditedSearch] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ResponseCategory | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const searchParams = useSearchParams();

  const categories = data?.data ?? EMPTY_CATEGORIES;
  const categorySlug = searchParams.get('category') ?? '';
  const searchTerm = hasEditedSearch ? searchInput : categorySlug;

  const filteredCategories = useMemo(
    () =>
      categories.filter(
        (category) =>
          category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          category.slug?.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [categories, searchTerm],
  );

  const deleteMutation = useDeleteCategory();
  const { formUpdate, editOpen, setEditOpen, handleEditSubmit, updateMutation } = useUpdateCategoryController(selectedCategory);

  const handleEditDialogChange = (nextOpen: boolean) => {
    setEditOpen(nextOpen);

    if (!nextOpen) {
      setSelectedCategory(null);
    }
  };

  const handleDeleteDialogChange = (nextOpen: boolean) => {
    setIsDeleteDialogOpen(nextOpen);

    if (!nextOpen) {
      setSelectedCategory(null);
    }
  };

  const handleDeleteCategory = () => {
    if (!selectedCategory) return;

    deleteMutation.mutate(selectedCategory.id);
    setIsDeleteDialogOpen(false);
  };

  return {
    listView: {
      isLoading,
      isError,
      categoriesCount: categories.length,
      searchTerm,
      hasSearchTerm: Boolean(searchTerm),
      categories: filteredCategories,
      onSearchChange: (value: string) => {
        setHasEditedSearch(true);
        setSearchInput(value);
      },
      onCreateCategory: onOpenCreateCategory,
      onEditCategory: (category: ResponseCategory) => {
        setSelectedCategory(category);
        setEditOpen(true);
      },
      onDeleteCategory: (category: ResponseCategory) => {
        setSelectedCategory(category);
        setIsDeleteDialogOpen(true);
      },
    },
    editDialogView: {
      open: editOpen,
      onOpenChange: handleEditDialogChange,
      form: formUpdate,
      onSubmit: handleEditSubmit,
      isLoading: updateMutation.isPending,
    },
    deleteDialogView: {
      open: isDeleteDialogOpen,
      onOpenChange: handleDeleteDialogChange,
      onConfirm: handleDeleteCategory,
      isLoading: deleteMutation.isPending,
    },
  };
};
