'use client';

import { useEffect, useState } from 'react';
import { useQueries } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useGetAddresses } from '@/features/account/address/hooks/use-address';
import type { AddressListItem } from '@/features/account/address/types/Address.type';
import { useAuthSession } from '@/features/auth/hooks/use-auth-session';
import { ApiGetProductById } from '@/features/seller/products/api/api.client';
import { productKeys } from '@/features/seller/products/hooks/use-products';
import { useGetStoreAddress } from '@/features/seller/store-address/hooks/use-store-address';
import { formatStoreAddressArea } from '@/features/seller/store-address/lib/store-address.helpers';
import { useCalculateShippingCost } from '@/features/shipping/hooks/use-shipping';
import { buildCheckoutShippingWeight, flattenShippingOptions, getDefaultShippingOptionKey } from '@/features/shipping/lib/shipping.helpers';
import type { ShippingCalculationResponse } from '@/features/shipping/types/shipping.types';
import { formatCurrencyID, formatWeightGram } from '@/lib/utils/format';
import { buildCheckoutProductMap, buildCheckoutSummary, clearStoredCheckoutItems, readStoredCheckoutItems, resolveCheckoutItem, resolveSelectedAddressId } from '../lib/checkout.helpers';
import type { StoredCheckoutItem } from '../types/checkout.types';
import { ApiCreateOrder, ApiCreateSnapToken } from '@/features/order/api/api.client';

export function useCheckoutPageController() {
  const [hydrated, setHydrated] = useState(false);
  const { isAuthenticated, isLoading: isSessionLoading } = useAuthSession();
  const [storedItems, setStoredItems] = useState<StoredCheckoutItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');

  useEffect(() => {
    setHydrated(true);
    setStoredItems(readStoredCheckoutItems());
  }, []);
  const [buyerNote, setBuyerNote] = useState('');
  const [selectedCourier, setSelectedCourier] = useState('ninja');
  const [shippingQuote, setShippingQuote] = useState<ShippingCalculationResponse | null>(null);
  const [selectedShippingOptionKey, setSelectedShippingOptionKey] = useState('');

  const uniqueProductIds = [...new Set(storedItems.map((item) => item.productId))];
  const productQueries = useQueries({
    queries: uniqueProductIds.map((productId) => ({
      queryKey: productKeys.detail(productId),
      queryFn: () => ApiGetProductById(productId),
      enabled: Boolean(productId),
      refetchOnWindowFocus: false,
    })),
  });

  const productMap = buildCheckoutProductMap(productQueries.map((query) => query.data));
  const checkoutItems = storedItems.map((item) => resolveCheckoutItem(item, productMap.get(item.productId)));
  const productsLoading = productQueries.some((query) => query.isPending);
  const productFetchFailed = productQueries.some((query) => query.isError);

  const { data: addressResponse, isLoading: isAddressesLoading } = useGetAddresses({
    enabled: isAuthenticated,
  });
  const addresses: AddressListItem[] = addressResponse?.data ?? [];
  const resolvedSelectedAddressId = resolveSelectedAddressId(addresses, selectedAddressId);
  const selectedAddress = addresses.find((address) => address.id === resolvedSelectedAddressId) ?? null;
  const { data: storeAddress, isLoading: isStoreAddressLoading } = useGetStoreAddress({
    enabled: isAuthenticated,
  });
  const shippingMutation = useCalculateShippingCost();

  const summary = buildCheckoutSummary(checkoutItems);
  const shippingOriginId = storeAddress?.originId ?? '';
  const shippingDestinationId = selectedAddress?.origin ?? '';
  const shippingWeight = buildCheckoutShippingWeight(summary.totalWeightGram);
  const shippingOptions = flattenShippingOptions(shippingQuote);
  const selectedShippingOption = shippingOptions.find((option) => option.key === selectedShippingOptionKey) ?? null;
  const shippingCost = selectedShippingOption?.price ?? 0;
  const grandTotal = summary.subtotal + shippingCost;
  const canCheckShipping = isAuthenticated && checkoutItems.length > 0 && Boolean(shippingOriginId) && Boolean(shippingDestinationId);
  const canProceed = isAuthenticated && checkoutItems.length > 0 && Boolean(selectedAddress) && !summary.hasUnavailableItem && Boolean(selectedShippingOption);

  const resetShippingSelection = () => {
    setShippingQuote(null);
    setSelectedShippingOptionKey('');
  };

  const handleSelectAddress = (addressId: string) => {
    setSelectedAddressId(addressId);
    resetShippingSelection();
  };

  const handleSelectCourier = (courier: string) => {
    setSelectedCourier(courier);
    resetShippingSelection();
  };

  const handleCheckShipping = async () => {
    if (!selectedAddress) {
      toast.error('Pilih alamat pengiriman terlebih dahulu');
      return;
    }

    if (!shippingOriginId) {
      toast.error('Origin toko belum tersedia. Atur store address terlebih dahulu.');
      return;
    }

    if (!shippingDestinationId) {
      toast.error('Alamat tujuan belum memiliki district ID yang valid.');
      return;
    }

    try {
      const response = await shippingMutation.mutateAsync({
        origin: shippingOriginId,
        destination: shippingDestinationId,
        weight: shippingWeight,
        courier: selectedCourier,
      });

      const options = flattenShippingOptions(response);
      setShippingQuote(response);
      setSelectedShippingOptionKey(getDefaultShippingOptionKey(options));
    } catch {
      setShippingQuote(null);
      setSelectedShippingOptionKey('');
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      toast.error('Silakan login untuk melanjutkan checkout');
      return;
    }

    if (checkoutItems.length === 0) {
      toast.error('Belum ada produk yang siap di-checkout');
      return;
    }

    if (!selectedAddress) {
      toast.error('Pilih alamat pengiriman terlebih dahulu');
      return;
    }

    if (summary.hasUnavailableItem) {
      toast.error('Ada produk yang perlu diperbarui sebelum checkout dilanjutkan');
      return;
    }

    if (!selectedShippingOption) {
      toast.error('Pilih layanan pengiriman terlebih dahulu');
      return;
    }

    setIsSubmitting(true);

    try {
      const order = await ApiCreateOrder({
        items: checkoutItems.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
        })),
        addressId: selectedAddress.id,
        courierCode: selectedShippingOption.courierCode,
        serviceCode: selectedShippingOption.serviceCode,
        serviceName: selectedShippingOption.serviceName,
        shippingFee: selectedShippingOption.price,
        shippingEtd: selectedShippingOption.estimated ?? '',
        notes: buyerNote || undefined,
      });

      const snapResult = await ApiCreateSnapToken(order.id);
      clearStoredCheckoutItems();

      window.location.href = snapResult.checkoutUrl;
    } catch (error: any) {
      toast.error(error.message || 'Gagal memproses pesanan');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    headerView: {
      totalItems: summary.totalItems,
      totalWeightLabel: formatWeightGram(summary.totalWeightGram),
    },
    addressSection: {
      isAuthenticated,
      isSessionLoading,
      isLoading: isAddressesLoading,
      addresses,
      selectedAddressId: resolvedSelectedAddressId,
      onSelectAddress: handleSelectAddress,
    },
    itemsSection: {
      items: checkoutItems,
      isLoading: productsLoading,
      hasSyncError: productFetchFailed,
    },
    shippingSection: {
      storeAddress: storeAddress ?? null,
      storeAddressAreaLabel: formatStoreAddressArea(storeAddress),
      isStoreAddressLoading,
      selectedAddress,
      selectedCourier,
      onSelectCourier: handleSelectCourier,
      onCheckShipping: handleCheckShipping,
      isCheckingShipping: shippingMutation.isPending,
      canCheckShipping,
      options: shippingOptions,
      selectedShippingOptionKey,
      onSelectShippingOption: setSelectedShippingOptionKey,
    },
    buyerNoteSection: {
      value: buyerNote,
      onChange: setBuyerNote,
    },
    summaryCard: {
      totalItems: summary.totalItems,
      subtotalLabel: formatCurrencyID(summary.subtotal),
      shippingCostLabel: selectedShippingOption ? formatCurrencyID(shippingCost) : 'Belum dipilih',
      shippingServiceLabel: selectedShippingOption ? `${selectedShippingOption.courierName} - ${selectedShippingOption.serviceCode}` : 'Pilih layanan pengiriman',
      totalWeightLabel: formatWeightGram(summary.totalWeightGram),
      grandTotalLabel: formatCurrencyID(grandTotal),
      selectedAddress,
      buyerNote,
      canProceed,
      isSubmitting,
    },
    onPlaceOrder: handlePlaceOrder,
  };
}
