'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { TableCategories } from './TableCategories';
import { CategoryTableSkeleton } from './CategoryTableSkeleton';
import type { useCategoriesListController } from '../controllers/use-categories-list-controller';

type ListCategoriesProps = ReturnType<typeof useCategoriesListController>['listView'];

export const ListCategories = ({ isLoading, isError, categoriesCount, searchTerm, hasSearchTerm, categories, onSearchChange, onCreateCategory, onEditCategory, onDeleteCategory }: ListCategoriesProps) => {
  if (isError) {
    return <div className="p-4 text-center text-red-500">Gagal mengambil data kategori.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Daftar Kategori</CardTitle>
            <CardDescription>{categoriesCount} kategori tersedia</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
              <Input placeholder="Cari kategori..." value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} className="w-full pl-9 sm:w-64" />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? <CategoryTableSkeleton /> : <TableCategories categories={categories} hasSearchTerm={hasSearchTerm} onCreateCategory={onCreateCategory} onEditCategory={onEditCategory} onDeleteCategory={onDeleteCategory} />}
      </CardContent>
    </Card>
  );
};
