import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type UpdateAddressSchema, updateAddressSchema } from '../schema/address.schema';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UpdateAddressInput } from '../types/Address.type';
import { LoadingButton } from '@/components/common/ButtonLoading';

interface AddressEditFormProps {
  form: ReturnType<typeof useForm<UpdateAddressSchema>>;
  onSubmit: (data: UpdateAddressSchema) => void;
  isLoading: boolean;
}

export const AddressEditForm = ({ form, onSubmit, isLoading }: AddressEditFormProps) => {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label>Label Alamat</Label>
          <Input {...form.register('label')} placeholder="Rumah/Kantor" />
          {form.formState.errors.label && <span className="text-xs text-red-500">{form.formState.errors.label.message}</span>}
        </div>
        <div className="space-y-1">
          <Label>Nama Penerima</Label>
          <Input {...form.register('recipientName')} />
          {form.formState.errors.recipientName && <span className="text-xs text-red-500">{form.formState.errors.recipientName.message}</span>}
        </div>
      </div>
      <div className="space-y-1">
        <Label>Nomor Telepon</Label>
        <Input {...form.register('phone')} placeholder="+62..." />
        {form.formState.errors.phone && <span className="text-xs text-red-500">{form.formState.errors.phone.message}</span>}
      </div>
      <div className="space-y-1">
        <Label>Jalan & Blok</Label>
        <Input {...form.register('jalan')} />
        {form.formState.errors.jalan && <span className="text-xs text-red-500">{form.formState.errors.jalan.message}</span>}
      </div>
      <div className="space-y-1">
        <Label>Detail Alamat</Label>
        <Input {...form.register('detail')} />
        {form.formState.errors.detail && <span className="text-xs text-red-500">{form.formState.errors.detail.message}</span>}
      </div>
      <LoadingButton type="submit" variant={'red'} isLoading={isLoading} disabled={isLoading} className="w-full">
        {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
      </LoadingButton>
    </form>
  );
};
