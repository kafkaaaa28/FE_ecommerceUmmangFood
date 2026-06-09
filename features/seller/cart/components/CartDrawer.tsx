'use client';

import { Button } from '@/components/ui/button';
import { CartDrawerItem, type CartDrawerItemViewModel } from './CartDrawerItem';
import { Checkbox } from '@/components/ui/checkbox';

type CartDrawerProps = {
  state: 'closed' | 'unauthenticated' | 'empty' | 'ready';
  items: CartDrawerItemViewModel[];
  isAllSelected: boolean;
  selectedCount: number;
  totalCheckoutLabel: string;
  onToggleAll: () => void;
};

export const CartDrawer = ({ state, items, isAllSelected, selectedCount, totalCheckoutLabel, onToggleAll }: CartDrawerProps) => {
  if (state === 'closed') {
    return null;
  }

  if (state === 'unauthenticated') {
    return (
      <div className="p-4">
        <p className="text-center text-gray-500">Silakan masuk untuk melihat keranjang Anda.</p>
      </div>
    );
  }

  if (state === 'empty') {
    return (
      <div className="flex h-full flex-col">
        <div className="no-scrollbar flex-1 overflow-y-auto px-4">
          <p className="text-center text-gray-500">Keranjang Anda kosong.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col  ">
      <div className=" px-2">
        <label className="mb-4 flex items-center gap-2 text-sm">
          <Checkbox checked={isAllSelected} onCheckedChange={onToggleAll} variant={'success'} />
          Pilih semua
        </label>

        <ul className="space-y-4 h-[60vh] overflow-y-auto  p-2">
          {items.map((item) => (
            <CartDrawerItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
      <div className="absolute bottom-0 right-0 left-0 border-t bg-white p-4">
        <div className="border-t p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total {selectedCount} item</span>
            <span className="font-semibold">{totalCheckoutLabel}</span>
          </div>

          <Button type="button" disabled={selectedCount === 0} variant={'red'} className="w-full">
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};
