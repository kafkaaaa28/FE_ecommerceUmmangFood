'use client';

import { useMemo, useState } from 'react';
import { getCoreRowModel, useReactTable, SortingState, getSortedRowModel } from '@tanstack/react-table';
import { getMovementDisplayInfo } from '../../lib/stock-movement.helpers';
import type { InventoryLookupItem } from '../../lib/stock-movement.helpers';
import type { StockMovementResponse } from '../../types/stock-movements.types';
import { columns } from './Colums';
import DekstopTable from './DesktopTable';
import { MobileCardStockMovemnt } from './MobileCard';
import { TooltipProvider } from '@/components/ui/tooltip';
type Props = {
  movements: StockMovementResponse[];
  inventoryLookup: Map<string, InventoryLookupItem>;
};

type StockMovementTableRow = {
  movement: StockMovementResponse;
  displayInfo: ReturnType<typeof getMovementDisplayInfo>;
};

export function StockMovementTable({ movements, inventoryLookup }: Props) {
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const toggleMobileExpand = (id: string) => {
    setExpandedMobileId(expandedMobileId === id ? null : id);
  };

  const data = useMemo<StockMovementTableRow[]>(
    () =>
      movements.map((movement) => ({
        movement,
        displayInfo: getMovementDisplayInfo(inventoryLookup.get(movement.inventoryId)),
      })),
    [inventoryLookup, movements],
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
  });

  return (
    <TooltipProvider>
      <div className="min-w-0 space-y-4">
        <DekstopTable table={table} />

        <MobileCardStockMovemnt data={data} expandedMobileId={expandedMobileId} toggleMobileExpand={toggleMobileExpand} />
      </div>
    </TooltipProvider>
  );
}
