import { useMemo, useState, useRef } from 'react';
import type { CartResponse } from '../cart.types';
import { useDeleteCartItem, useUpdateCartItemQuantity } from './use-cart';

type CartItem = CartResponse['items'][number];
type QuantityAction = 'plus' | 'minus';

export const useCartDrawerState = (items: CartItem[]) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const { mutate: updateCartItemQuantity } = useUpdateCartItemQuantity();
  const { mutate: deleteCartItem } = useDeleteCartItem();
  const visibleItems = useMemo(
    () =>
      items.filter((item) => {
        const quantity = quantities[item.id] ?? item.quantity;
        return quantity > 0;
      }),
    [items, quantities],
  );

  const selectedItems = useMemo(() => visibleItems.filter((item) => selectedIds.has(item.id)), [selectedIds, visibleItems]);

  const totalCheckout = useMemo(
    () =>
      selectedItems.reduce((total, item) => {
        const quantity = quantities[item.id] ?? item.quantity;
        const price = item.variant.price ?? 0;

        return total + price * quantity;
      }, 0),
    [quantities, selectedItems],
  );

  const isAllSelected = useMemo(() => visibleItems.length > 0 && visibleItems.every((item) => selectedIds.has(item.id)), [selectedIds, visibleItems]);

  const getQuantity = (item: CartItem) => quantities[item.id] ?? item.quantity;
  const isSelected = (id: string) => selectedIds.has(id);

  const toggleItemSelection = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  const toggleAllSelection = () => {
    setSelectedIds(isAllSelected ? new Set() : new Set(visibleItems.map((item) => item.id)));
  };

  const debounceTimers = useRef<Record<string, NodeJS.Timeout>>({});

  const debounceUpdateQuantity = (productId: string, variantId: string, quantity: number) => {
    const key = `${productId}-${variantId}`;

    if (debounceTimers.current[key]) {
      clearTimeout(debounceTimers.current[key]);
    }

    debounceTimers.current[key] = setTimeout(() => {
      updateCartItemQuantity({
        productId,
        data: {
          variantId,
          quantity,
        },
      });
    }, 700);
  };

  const updateItemQuantity = (id: string, variantId: string, productId: string, currentQuantity: number, action: QuantityAction) => {
    const nextQuantity = action === 'plus' ? currentQuantity + 1 : currentQuantity - 1;

    if (nextQuantity <= 0) {
      setQuantities((prev) => ({
        ...prev,
        [id]: 0,
      }));

      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      deleteCartItem({ productId, data: { variantId } });
      return;
    }

    setQuantities((prev) => ({
      ...prev,
      [id]: nextQuantity,
    }));
    debounceUpdateQuantity(productId, variantId, nextQuantity);
  };

  return {
    visibleItems,
    selectedCount: selectedItems.length,
    totalCheckout,
    isAllSelected,
    getQuantity,
    isSelected,
    toggleItemSelection,
    toggleAllSelection,
    updateItemQuantity,
  };
};
