// features/account/address/components/AddressList.tsx
'use client';

import { useState } from 'react';
import { MapPin, Trash } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDeleteDialog } from '@/components/common/Dialog/DialogDelete';
import { FormDialog } from '@/components/common/Dialog/DialogForm';
import { AddressEditForm } from '../form/AddressEditForm';
import { useDeleteAddress, useGetAddresses } from '../hooks/use-address';
import { useUpdateAddressController } from '../controller/UpdateAddressController';
import type { AddressListItem } from '../types/Address.type';

export const AddressList = () => {
  const { data, isLoading, isError } = useGetAddresses();
  const [openDeleteAddress, setOpenDeleteAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<AddressListItem | null>(null);

  const addresses: AddressListItem[] = data?.data ?? [];
  const deleteMutation = useDeleteAddress();
  const updateAddressController = useUpdateAddressController(selectedAddress);

  const { form, editOpen, setEditOpen, handleEditSubmit, updateMutation } = updateAddressController;

  if (isLoading) return <div className="p-4 text-center">Memuat alamat...</div>;
  if (isError) return <div className="p-4 text-center text-red-500">Gagal mengambil data alamat.</div>;

  return (
    <div className="space-y-4">
      {addresses.length === 0 ? (
        <Card className="flex min-h-32 flex-col items-center justify-center px-4 py-6 text-center sm:min-h-40 md:min-h-48">
          <MapPin className="mb-3 h-8 w-8 text-muted-foreground sm:h-10 sm:w-10 md:h-12 md:w-12" />
          <p className="text-sm text-muted-foreground sm:text-base">Anda belum memiliki alamat tersimpan.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <Card
              key={address.id}
              className="group relative cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
              onClick={() => {
                setSelectedAddress(address);
                setEditOpen(true);
              }}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2 text-lg">
                  <div className="flex gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <p className="text-sm">{address.label}</p>
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    className="hover:text-red-500"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAddress(address);
                      setOpenDeleteAddress(true);
                    }}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </CardTitle>

                <CardDescription className="text-sm font-medium text-foreground">
                  {address.recipientName} | {address.phone}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {address.jalan}, {address.kelurahan}, {address.kecamatan}, {address.kota}, {address.provinsi}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <FormDialog
        open={editOpen}
        onOpenChange={(open) => {
          setEditOpen(open);
          if (!open) setSelectedAddress(null);
        }}
        title="Update Alamat"
        description="Perbarui informasi alamat Anda di sini."
      >
        <AddressEditForm form={form} onSubmit={handleEditSubmit} isLoading={updateMutation.isPending} />
      </FormDialog>

      <ConfirmDeleteDialog
        open={openDeleteAddress}
        onOpenChange={setOpenDeleteAddress}
        title="Hapus Alamat"
        description="Apakah Anda yakin ingin menghapus alamat ini?"
        confirmText="Ya, hapus"
        isLoading={deleteMutation.isPending}
        onConfirm={() => {
          if (!selectedAddress) return;
          deleteMutation.mutate(selectedAddress.id);
          setOpenDeleteAddress(false);
        }}
      />
    </div>
  );
};
