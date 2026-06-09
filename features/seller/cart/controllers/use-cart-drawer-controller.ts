'use client';

import type { CartResponse } from '../cart.types';
import { useCartDrawerState } from '../hooks/use-cart-drawer';
import { formatCurrencyID } from '@/lib/utils/format';

type UseCartDrawerControllerParams = {
  data?: CartResponse;
  isAuthenticated: boolean;
  isOpenDrawerCart: boolean;
};

export const useCartDrawerController = ({ data, isAuthenticated, isOpenDrawerCart }: UseCartDrawerControllerParams) => {
  const items = data?.items ?? [];
  const { visibleItems, selectedCount, totalCheckout, isAllSelected, getQuantity, isSelected, toggleItemSelection, toggleAllSelection, updateItemQuantity } = useCartDrawerState(items);
  if (!isOpenDrawerCart) {
    return {
      state: 'closed' as const,
      items: [],
      isAllSelected: false,
      selectedCount: 0,
      totalCheckoutLabel: formatCurrencyID(0),
      onToggleAll: () => undefined,
    };
  }

  if (!isAuthenticated) {
    return {
      state: 'unauthenticated' as const,
      items: [],
      isAllSelected: false,
      selectedCount: 0,
      totalCheckoutLabel: formatCurrencyID(0),
      onToggleAll: () => undefined,
    };
  }

  if (visibleItems.length === 0) {
    return {
      state: 'empty' as const,
      items: [],
      isAllSelected: false,
      selectedCount: 0,
      totalCheckoutLabel: formatCurrencyID(0),
      onToggleAll: () => undefined,
    };
  }

  return {
    state: 'ready' as const,
    items: visibleItems.map((item) => {
      const quantity = getQuantity(item);

      return {
        id: item.id,
        productName: item.product.name,
        variantLabel: item.variant.variantName ?? item.product.name,
        imageUrl: item.variant.imageUrl ?? item.product.imageUrl,
        priceLabel: formatCurrencyID(item.variant.price ?? 0),
        sku: item.variant.sku,
        quantity,
        checked: isSelected(item.id),
        onToggle: () => toggleItemSelection(item.id),
        onChangeQuantity: (action: 'plus' | 'minus') => updateItemQuantity(item.id, item.variant.id, item.productId, quantity, action),
      };
    }),
    isAllSelected,
    selectedCount,
    totalCheckoutLabel: formatCurrencyID(totalCheckout),
    onToggleAll: toggleAllSelection,
  };
};
