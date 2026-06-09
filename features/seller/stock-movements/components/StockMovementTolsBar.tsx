import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { StockMovementType } from '../types/stock-movements.types';
import { STOCK_MOVEMENT_TYPE_LABELS } from '../lib/stock-movement.helpers';

export const ALL_TYPES = 'semua_tipe';

const STOCK_TYPE_OPTIONS = Object.entries(STOCK_MOVEMENT_TYPE_LABELS).map(([value, label]) => ({
  value: value as StockMovementType,
  label,
}));

type Props = {
  searchTerm: string;
  type: StockMovementType | typeof ALL_TYPES;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: StockMovementType | typeof ALL_TYPES) => void;
};

export function StockMovementToolbar({ searchTerm, type, onSearchChange, onTypeChange }: Props) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(220px,1fr)_220px]">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Cari produk, varian, SKU, actor..." value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} />
      </div>

      <Select value={type} onValueChange={(value) => onTypeChange(value as StockMovementType | typeof ALL_TYPES)}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Filter tipe" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_TYPES}>Semua tipe</SelectItem>
          {STOCK_TYPE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
