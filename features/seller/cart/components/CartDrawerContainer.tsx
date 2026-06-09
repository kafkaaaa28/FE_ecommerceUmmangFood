'use client';

import { CartDrawer } from './CartDrawer';
import { useCartDrawerController } from '../controllers/use-cart-drawer-controller';
import type { CartResponse } from '../cart.types';

type CartDrawerContainerProps = {
  data?: CartResponse;
  isAuthenticated: boolean;
  isOpenDrawerCart: boolean;
};

export const CartDrawerContainer = ({ data, isAuthenticated, isOpenDrawerCart }: CartDrawerContainerProps) => {
  const controller = useCartDrawerController({
    data,
    isAuthenticated,
    isOpenDrawerCart,
  });

  return <CartDrawer {...controller} />;
};
