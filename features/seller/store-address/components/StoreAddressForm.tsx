'use client';

import { Combobox } from '@/components/common/Combobox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { useStoreAddressFormController } from '../controllers/use-store-address-form-controller';
import { StoreAddressDestinationSummary } from './StoreAddressDestinationSummary';
import { TextField } from '@/components/common/form';
import { readErrorMessage } from '@/lib/form/form.helpers';
type StoreAddressFormProps = ReturnType<typeof useStoreAddressFormController>;

export const StoreAddressForm = ({ form, destinationOptions, selectedDestination, selectedDestinationValue, selectedDestinationLabel, isSubmitting, onSearchDestination, onDestinationChange, onSubmit }: StoreAddressFormProps) => {
  return (
    <Card className="border-[#E8D8DE] bg-white">
      <CardHeader>
        <CardTitle className="text-[#31111A]">Alamat Toko</CardTitle>
        <CardDescription>Simpan area toko utama untuk kebutuhan operasional seller.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={onSubmit}>
          <div className="space-y-2">
            <TextField label="Nama toko" id="storeName" placeholder="Contoh: Ummang Food Makassar" error={readErrorMessage(form.formState.errors, 'storeName')} {...form.register('storeName')} />
          </div>

          <div className="space-y-2">
            <TextField label="Labet Alamat" id="label" placeholder="Contoh: Gudang Utama, Toko Pusat" error={readErrorMessage(form.formState.errors, 'label')} {...form.register('label')} />
          </div>

          <div className="space-y-2">
            <Label>Pilih Area Toko</Label>
            <Combobox data={destinationOptions} value={selectedDestinationValue} placeholder="Cari kelurahan / kecamatan" onSearch={onSearchDestination} onChange={onDestinationChange} />
            {form.formState.errors.districtId ? <p className="text-sm text-destructive">{form.formState.errors.districtId.message}</p> : null}
          </div>

          {selectedDestination ? (
            <StoreAddressDestinationSummary
              label={selectedDestinationLabel || `${selectedDestination.name}, ${selectedDestination.district}, ${selectedDestination.city}`}
              district={selectedDestination.district}
              city={selectedDestination.city}
              province={selectedDestination.provinsi}
            />
          ) : null}

          <div className="flex justify-end">
            <Button type="submit" variant="red" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : 'Simpan Alamat Toko'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
