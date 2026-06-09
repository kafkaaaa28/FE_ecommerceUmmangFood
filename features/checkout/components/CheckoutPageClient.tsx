'use client';

import { useCheckoutPageController } from '../controllers/useCheckoutPageController';
import { CheckoutAddressSection } from './CheckoutAddressSection';
import { CheckoutBuyerNoteSection } from './CheckoutBuyerNoteSection';
import { CheckoutHeader } from './CheckoutHeader';
import { CheckoutItemsSection } from './CheckoutItemsSection';
import { CheckoutShippingSection } from './CheckoutShippingSection';
import { CheckoutSummaryCard } from './CheckoutSummaryCard';

export function CheckoutPageClient() {
  const controller = useCheckoutPageController();

  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
      <CheckoutHeader {...controller.headerView} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_360px] lg:items-start">
        <div className="space-y-6">
          <CheckoutAddressSection {...controller.addressSection} />
          <CheckoutItemsSection {...controller.itemsSection} />
          <CheckoutShippingSection {...controller.shippingSection} />
          <CheckoutBuyerNoteSection {...controller.buyerNoteSection} />
        </div>

        <CheckoutSummaryCard {...controller.summaryCard} onPlaceOrder={controller.onPlaceOrder} />
      </div>
    </main>
  );
}
