import type { AddressListItem } from '@/features/account/address/types/Address.type';
import { formatCheckoutAddress } from '../lib/checkout.helpers';

type CheckoutAddressOptionCardProps = {
  address: AddressListItem;
  isSelected: boolean;
  onSelect: (addressId: string) => void;
};

export function CheckoutAddressOptionCard({ address, isSelected, onSelect }: CheckoutAddressOptionCardProps) {
  return (
    <button
      className={`rounded-2xl border p-4 text-left transition ${isSelected ? 'border-[#AA3D2F] bg-[#FFF7F2] shadow-sm' : 'border-border bg-background hover:border-[#D8A18D]'}`}
      onClick={() => onSelect(address.id)}
      type="button"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-foreground">{address.label}</p>
          <p className="mt-1 text-sm text-foreground">
            {address.recipientName} | {address.phone}
          </p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${isSelected ? 'bg-[#AA3D2F] text-white' : 'bg-muted text-muted-foreground'}`}>{isSelected ? 'Dipilih' : 'Pilih'}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{formatCheckoutAddress(address)}</p>
    </button>
  );
}
