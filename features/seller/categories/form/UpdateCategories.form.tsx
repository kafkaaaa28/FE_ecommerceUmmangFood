import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateCategorySchema, type UpdateCategorySchema } from '../schema/categories.schema';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UpdateCategoryData } from '../categories.types';
import { LoadingButton } from '@/components/common/ButtonLoading';

interface CategoriesEditFormProps {
  form: ReturnType<typeof useForm<UpdateCategorySchema>>;
  onSubmit: (data: UpdateCategorySchema) => void;
  isLoading: boolean;
}

export const CategoriesEditForm = ({ form, onSubmit, isLoading }: CategoriesEditFormProps) => {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex flex-col space-y-4">
        <div className="space-y-1">
          <Label>Nama Kategori</Label>
          <Input {...form.register('name')} />
          {form.formState.errors.name && <span className="text-xs text-red-500">{form.formState.errors.name.message}</span>}
        </div>
        <div className="space-y-1">
          <Label>Slug</Label>
          <Input {...form.register('slug')} />
          {form.formState.errors.slug && <span className="text-xs text-red-500">{form.formState.errors.slug.message}</span>}
        </div>
      </div>

      <LoadingButton type="submit" variant={'red'} isLoading={isLoading} disabled={isLoading} className="w-full">
        {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
      </LoadingButton>
    </form>
  );
};
