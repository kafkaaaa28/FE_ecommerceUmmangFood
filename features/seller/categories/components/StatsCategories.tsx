'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderTree, Tag, Package, Calendar } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { useCategoriesStatsController } from '../controllers/use-categories-stats-controller';

const StatsCategories = () => {
  const { isLoading, totalCategories, activeCategories, totalProducts, latestCategoryName } = useCategoriesStatsController();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Kategori</CardTitle>
          <FolderTree className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{isLoading ? <Spinner /> : totalCategories}</div>
          <p className="text-xs text-muted-foreground">Seluruh kategori produk</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Kategori Aktif</CardTitle>
          <Tag className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{isLoading ? <Spinner /> : activeCategories}</div>
          <p className="text-xs text-muted-foreground">Semua kategori aktif</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{isLoading ? <Spinner /> : totalProducts}</div>
          <p className="text-xs text-muted-foreground">Tersebar dalam kategori</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Kategori Terbaru</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-sm font-medium truncate">{isLoading ? <Spinner /> : latestCategoryName}</div>
          <p className="text-xs text-muted-foreground">Ditambahkan terakhir</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatsCategories;
