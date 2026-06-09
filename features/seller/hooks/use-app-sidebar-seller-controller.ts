'use client';

import { useSession } from 'next-auth/react';

export const useAppSidebarSellerController = () => {
  const { data: session } = useSession();

  return {
    user: {
      name: session?.user?.name || 'Seller',
      roleLabel: 'Seller',
      avatar: session?.user?.image,
      fallback: 'BS',
    },
  };
};
