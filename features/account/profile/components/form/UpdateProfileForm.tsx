import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UseFormReturn } from 'react-hook-form';
import { UpdateProfileInput } from '../../schema/profile/profile.schema';

type Props = {
  form: UseFormReturn<UpdateProfileInput>;
};

export function UpdateProfileForm({ form }: Props) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nama</Label>
        <Input id="name" type="text" placeholder="Ummang" className="focus-visible:ring-2 text-black focus-visible:ring-red-400" {...register('name')} required />
        {errors.name?.message && <p className="text-sm text-red-500">{errors.name.message}</p>}
      </div>
    </div>
  );
}
