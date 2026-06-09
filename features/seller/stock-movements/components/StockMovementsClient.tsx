'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetProducts } from '../../products/hooks/use-products';
import { useGetStockMovements } from '../hooks/use-stock-movements';
import type { StockMovementType } from '../types/stock-movements.types';
import { StockMovementToolbar, ALL_TYPES } from './StockMovementTolsBar';
import { StockMovementTable } from './table/StockMovementTable';
import { StockMovementEmptyState } from './table/StockMovementEmptyTable';
import { StockMovementLoadingTable } from './table/StockMovementLoadingTable';
import { matchesStockMovementSearch } from '../lib/stock-movement.helpers';

export default function StockMovementsClient() {
  const [searchTerm, setSearchTerm] = useState('');
  const [type, setType] = useState<StockMovementType | typeof ALL_TYPES>(ALL_TYPES);

  const query = useMemo(
    () => ({
      type: type === ALL_TYPES ? undefined : type,
    }),
    [type],
  );

  const { data: movements = [], isError, isLoading } = useGetStockMovements(query);
  const { data: products = [] } = useGetProducts();
  const inventoryLookup = useMemo(() => {
    const lookup = new Map();

    products.forEach((product) => {
      product.variants.forEach((variant) => {
        if (!variant.inventory?.id) return;

        lookup.set(variant.inventory.id, {
          productName: product.name,
          sku: variant.sku || null,
          variantName: variant.variantName,
        });
      });
    });

    return lookup;
  }, [products]);

  const filteredMovements = useMemo(() => movements.filter((movement) => matchesStockMovementSearch(movement, searchTerm, inventoryLookup.get(movement.inventoryId))), [inventoryLookup, movements, searchTerm]);

  return (
    <div className="min-w-0 space-y-6 p-6">
      <Card className="min-w-0 border-border/70">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Riwayat Stok</CardTitle>
              <CardDescription>{filteredMovements.length} pergerakan stok tampil</CardDescription>
            </div>

            <StockMovementToolbar searchTerm={searchTerm} type={type} onSearchChange={setSearchTerm} onTypeChange={setType} />
          </div>
        </CardHeader>

        <CardContent className="min-w-0">
          {isError ? (
            <div className="rounded-lg border border-destructive/30 px-4 py-10 text-center text-sm text-destructive">Riwayat stok belum bisa dimuat.</div>
          ) : isLoading ? (
            <StockMovementLoadingTable />
          ) : filteredMovements.length === 0 ? (
            <StockMovementEmptyState hasMovements={movements.length > 0} />
          ) : (
            <StockMovementTable movements={filteredMovements} inventoryLookup={inventoryLookup} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
