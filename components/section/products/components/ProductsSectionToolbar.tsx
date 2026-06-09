'use client';

import { Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ProductSortOption } from '../products-section.types';

type ProductsSectionToolbarProps = {
  categories: string[];
  selectedCategory: string;
  sortBy: ProductSortOption;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
};

export function ProductsSectionToolbar({ categories, selectedCategory, sortBy, onCategoryChange, onSortChange }: ProductsSectionToolbarProps) {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800 md:flex-row md:items-center">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filter:</span>
        </div>

        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Semua kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua kategori</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Urutkan:</span>
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Terbaru</SelectItem>
              <SelectItem value="price-asc">Harga: rendah ke tinggi</SelectItem>
              <SelectItem value="price-desc">Harga: tinggi ke rendah</SelectItem>
              <SelectItem value="popular">Terpopuler</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
