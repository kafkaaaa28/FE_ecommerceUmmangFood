'use client';

import Image from 'next/image';
import { Checkbox } from '@/components/ui/checkbox';
export type CartDrawerItemViewModel = {
  id: string;
  productName: string;
  variantLabel: string;
  imageUrl?: string | null;
  priceLabel: string;
  sku?: string | null;
  quantity: number;
  checked: boolean;
  onToggle: () => void;
  onChangeQuantity: (action: 'plus' | 'minus') => void;
};

type CartDrawerItemProps = {
  item: CartDrawerItemViewModel;
};

export const CartDrawerItem = ({ item }: CartDrawerItemProps) => {
  return (
    <li className="flex items-center gap-3 rounded-lg border p-3 ">
      <Checkbox checked={item.checked} onCheckedChange={item.onToggle} variant={'success'} />

      {item.imageUrl ? (
        <Image src={item.imageUrl} alt={item.variantLabel} width={60} height={60} className="h-[60px] w-[60px] rounded-md object-cover" />
      ) : (
        <div className="flex h-[60px] w-[60px] items-center justify-center rounded bg-muted text-xs">No Image</div>
      )}

      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-sm font-semibold">{item.productName}</p>
        <h3 className="line-clamp-1 text-sm text-muted-foreground">{item.variantLabel}</h3>
        <p className="text-sm font-medium">{item.priceLabel}</p>

        {item.sku ? <p className="text-xs text-muted-foreground">SKU: {item.sku}</p> : null}

        <div className="mt-2 flex items-center gap-2">
          <button type="button" onClick={() => item.onChangeQuantity('minus')} className="h-7 w-7 rounded border">
            -
          </button>

          <span className="w-6 text-center text-sm">{item.quantity}</span>

          <button type="button" onClick={() => item.onChangeQuantity('plus')} className="h-7 w-7 rounded border">
            +
          </button>
        </div>
      </div>
    </li>
  );
};
