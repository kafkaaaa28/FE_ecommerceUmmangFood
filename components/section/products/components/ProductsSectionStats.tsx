type ProductsSectionStatsProps = {
  stats: {
    total: number;
    categories: number;
    variants: number;
    lowStock: number;
  };
};

export function ProductsSectionStats({ stats }: ProductsSectionStatsProps) {
  return (
    <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p className="text-2xl font-bold text-primary">{stats.total}</p>
        <p className="text-xs text-muted-foreground">Total produk</p>
      </div>
      <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p className="text-2xl font-bold text-primary">{stats.categories}</p>
        <p className="text-xs text-muted-foreground">Kategori</p>
      </div>
      <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p className="text-2xl font-bold text-primary">{stats.variants}</p>
        <p className="text-xs text-muted-foreground">Varian</p>
      </div>
      <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-gray-800">
        <p className="text-2xl font-bold text-orange-500">{stats.lowStock}</p>
        <p className="text-xs text-muted-foreground">Stok terbatas</p>
      </div>
    </div>
  );
}
