'use client';

import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { FormDialog } from '@/components/common/Dialog/DialogForm';
import CategoriesForm from '../form/Categories.form';
import { CategoriesEditForm } from '../form/UpdateCategories.form';
import type { useCreateCategoryController } from '../controllers/CreateCategoriesController';
import type { useCategoriesListController } from '../controllers/use-categories-list-controller';

type CategoriesDialogsProps = {
  createCategory: Pick<ReturnType<typeof useCreateCategoryController>, 'form' | 'onSubmit' | 'open' | 'setOpen'>;
  editDialog: ReturnType<typeof useCategoriesListController>['editDialogView'];
  deleteDialog: ReturnType<typeof useCategoriesListController>['deleteDialogView'];
};

export const CategoriesDialogs = ({ createCategory, editDialog, deleteDialog }: CategoriesDialogsProps) => {
  return (
    <>
      <CategoriesForm open={createCategory.open} setOpen={createCategory.setOpen} form={createCategory.form} onSubmit={createCategory.onSubmit} />
      <FormDialog open={editDialog.open} onOpenChange={editDialog.onOpenChange} title="Update Kategori" description="Perbarui informasi kategori Anda di sini.">
        <CategoriesEditForm form={editDialog.form} onSubmit={editDialog.onSubmit} isLoading={editDialog.isLoading} />
      </FormDialog>
      <ConfirmDeleteDialog
        open={deleteDialog.open}
        onOpenChange={deleteDialog.onOpenChange}
        title="Hapus Kategori"
        description="Apakah Anda yakin ingin menghapus kategori ini?"
        confirmText="Ya, hapus"
        isLoading={deleteDialog.isLoading}
        onConfirm={deleteDialog.onConfirm}
      />
    </>
  );
};
