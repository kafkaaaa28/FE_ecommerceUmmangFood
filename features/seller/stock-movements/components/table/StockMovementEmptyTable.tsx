import { Archive } from 'lucide-react';

type Props = {
  hasMovements: boolean;
};

export function StockMovementEmptyState({ hasMovements }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Archive className="h-6 w-6" />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold">{hasMovements ? 'Riwayat stok tidak ditemukan' : 'Belum ada riwayat stok'}</h3>

        <p className="max-w-md text-sm text-muted-foreground">{hasMovements ? 'Coba ubah kata kunci pencarian atau filter tipe.' : 'Pergerakan stok dari update manual dan proses sistem akan muncul di sini.'}</p>
      </div>
    </div>
  );
}
