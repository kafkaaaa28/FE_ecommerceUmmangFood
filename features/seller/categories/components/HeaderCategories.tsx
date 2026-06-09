'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

type HeaderCategoriesProps = {
  onCreateCategory: () => void;
};

const HeaderCategories = ({ onCreateCategory }: HeaderCategoriesProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manajemen Kategori</h1>
        <p className="text-muted-foreground mt-1">Kelola kategori produk untuk memudahkan pencarian produk</p>
      </div>
      <Button onClick={onCreateCategory}>
        <Plus className="h-4 w-4 mr-2" />
        Tambah Kategori
      </Button>
    </div>
  );
};

export default HeaderCategories;
