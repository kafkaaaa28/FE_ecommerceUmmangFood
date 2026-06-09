import { Package2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Path, UseFormReturn } from 'react-hook-form';
import { createSlug } from '@/lib/utils/text';
type CategoryFormValues = {
  name: string;
  slug?: string;
};

type CategoriesFormProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: UseFormReturn<CategoryFormValues>;
  onSubmit: (values: CategoryFormValues) => void;
};

export default function CategoriesForm({ open, setOpen, form, onSubmit }: CategoriesFormProps) {
  const productName = form.watch('name' as Path<CategoryFormValues>) as string;

  const slugPreview = createSlug(productName);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Kategori Baru</DialogTitle>
        </DialogHeader>
        <DialogDescription className="mb-4">Isi form di bawah untuk menambahkan kategori baru ke akun Anda.</DialogDescription>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="name">Nama Kategori</Label>
            <Input id="name" placeholder="Contoh: Elektronik, Pakaian" {...form.register('name')} />
            {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-slug-preview">Slug Otomatis</Label>
            <div className="flex items-center gap-2 rounded-xl border bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
              <Package2 className="h-4 w-4 text-primary" />
              <Input className="border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0" id="product-slug-preview" readOnly value={slugPreview || 'Slug akan dibuat otomatis dari nama produk'} />
            </div>
            {form.formState.errors.slug && <p className="text-sm text-destructive">{form.formState.errors.slug.message}</p>}
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Kategori</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
