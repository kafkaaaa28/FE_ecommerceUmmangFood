'use client';

import { ListCategories } from '@/features/seller/categories/components/ListCategories';
import HeaderCategories from '@/features/seller/categories/components/HeaderCategories';
import StatsCategories from '@/features/seller/categories/components/StatsCategories';
import { CategoriesDialogs } from '@/features/seller/categories/components/CategoriesDialogs';
import { useCreateCategoryController } from '@/features/seller/categories/controllers/CreateCategoriesController';
import { useCategoriesListController } from '@/features/seller/categories/controllers/use-categories-list-controller';

export default function CategoriesClient() {
  const createCategoryController = useCreateCategoryController();
  const openCreateCategory = () => createCategoryController.setOpen(true);
  const categoriesListController = useCategoriesListController({
    onOpenCreateCategory: openCreateCategory,
  });

  return (
    <div className="space-y-6 p-6">
      <HeaderCategories onCreateCategory={openCreateCategory} />
      <StatsCategories />
      <ListCategories {...categoriesListController.listView} />
      <CategoriesDialogs createCategory={createCategoryController} editDialog={categoriesListController.editDialogView} deleteDialog={categoriesListController.deleteDialogView} />
    </div>
  );
}
