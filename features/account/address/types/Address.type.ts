export type UpdateAddressInput = {
  id?: string;
  label?: string;
  recipientName?: string;
  phone?: string;
  jalan?: string;
  detail?: string | null;
};
export type AddressListItem = {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  kodePos?: string | null;
  jalan: string;
  detail: string | null;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  provinsi: string;
  origin: string | null;
};
