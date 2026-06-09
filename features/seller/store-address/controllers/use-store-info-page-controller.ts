'use client';

import { useGetStoreAddress } from '../hooks/use-store-address';

export function useStoreInfoPageController() {
  const storeAddressQuery = useGetStoreAddress();

  return {
    storeAddress: storeAddressQuery.data ?? null,
    isLoading: storeAddressQuery.isLoading,
    isError: storeAddressQuery.isError,
  };
}
