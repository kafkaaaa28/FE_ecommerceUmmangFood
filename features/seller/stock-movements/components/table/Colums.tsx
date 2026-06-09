import { ColumnDef } from '@tanstack/react-table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { FileText, Hash, Package, Box, Clock, Eye, ArrowUpDown } from 'lucide-react';
import { formatDateID } from '@/lib/utils/format';
import { getStockMovementIcon, getStockMovementColor, getStockMovementQtyColor } from './helpers';
import { getMovementDisplayInfo, getStockMovementActorLabel, getStockMovementQtyLabel, getStockMovementTypeLabel } from '../../lib/stock-movement.helpers';
import { StockMovementResponse } from '../../types/stock-movements.types';
import { Button } from '@base-ui/react';
export type StockMovementTableRow = {
  movement: StockMovementResponse;
  displayInfo: ReturnType<typeof getMovementDisplayInfo>;
};
export const columns: ColumnDef<StockMovementTableRow>[] = [
  {
    id: 'createdAt',
    accessorFn: (row) => row.movement.createdAt ?? '',
    sortingFn: 'datetime',
    header: ({ column }) => (
      <div className="flex cursor-pointer items-center gap-1" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        <Clock className="mr-1 h-3.5 w-3.5" />
        Tanggal
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </div>
    ),
    cell: ({ row }) => {
      const { movement } = row.original;

      return (
        <div className="space-y-0.5">
          <div className="font-medium">{movement.createdAt ? formatDateID(movement.createdAt, { withTime: true }) : '-'}</div>
          <div className="text-xs text-muted-foreground">ID: {movement.id.slice(-8)}</div>
        </div>
      );
    },
  },
  {
    id: 'product',
    header: () => (
      <div className="flex items-center gap-1">
        <Package className="mr-1 h-3.5 w-3.5" />
        Produk
      </div>
    ),
    cell: ({ row }) => {
      const { displayInfo } = row.original;

      return (
        <div className="space-y-1">
          <div className="font-semibold text-foreground">{displayInfo.productName}</div>
          {displayInfo.variantName && displayInfo.variantName !== displayInfo.productName && <div className="text-sm text-muted-foreground">{displayInfo.variantName}</div>}
        </div>
      );
    },
  },
  {
    id: 'sku',
    header: 'Varian / SKU',
    cell: ({ row }) => {
      const { displayInfo } = row.original;

      return <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">{displayInfo.sku || '-'}</code>;
    },
  },
  {
    id: 'type',
    accessorFn: (row) => row.movement.type ?? '',
    header: ({ column }) => (
      <div className="flex cursor-pointer items-center gap-1 font-medium" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        <Box className="mr-1 h-3.5 w-3.5" />
        Tipe
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </div>
    ),
    cell: ({ row }) => {
      const { movement } = row.original;

      return (
        <Badge variant="outline" className={`gap-1.5 font-medium ${getStockMovementColor(movement.type)}`}>
          {getStockMovementIcon(movement)}
          {getStockMovementTypeLabel(movement.type)}
        </Badge>
      );
    },
  },
  {
    id: 'qty',
    header: () => (
      <div className="flex items-center justify-end gap-1 font-medium">
        <Hash className="mr-1 h-3.5 w-3.5" />
        Qty
      </div>
    ),
    cell: ({ row }) => {
      const { movement } = row.original;

      return <span className={`inline-flex items-center gap-1 font-semibold ${getStockMovementQtyColor(movement.type)}`}>{getStockMovementQtyLabel(movement)}</span>;
    },
  },
  {
    id: 'actor',
    header: 'Oleh',
    cell: ({ row }) => {
      const { movement } = row.original;

      return (
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={movement.actor?.image || undefined} />
            <AvatarFallback className="text-[10px]">{movement.actor?.name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div>
            <div className="text-sm font-medium">{getStockMovementActorLabel(movement)}</div>
            {movement.actor?.email && <div className="text-xs text-muted-foreground">{movement.actor.email}</div>}
          </div>
        </div>
      );
    },
  },
  {
    id: 'reference',
    header: 'Catatan / Referensi',
    cell: ({ row }) => {
      const { movement } = row.original;

      return (
        <div className="space-y-1">
          {movement.note && (
            <div className="flex items-start gap-1.5 text-sm">
              <FileText className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
              <span className="line-clamp-2 text-muted-foreground">{movement.note}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-xs">
            <Hash className="h-3 w-3 text-muted-foreground" />
            <code className="text-muted-foreground">
              {movement.refType || '-'}
              {movement.refId && ` (${movement.refId})`}
            </code>
          </div>
        </div>
      );
    },
  },
] as ColumnDef<StockMovementTableRow>[];
