'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Field, FieldGroup } from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { UserProfile } from '../../types';
import { UpdateProfileUserController } from '../../controllers/UpdateProfileUserController';
import { UpdateProfileForm } from '../form/UpdateProfileForm';
import { LoadingButton } from '@/components/common/ButtonLoading';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
export function DialogEditProfile({ profile }: { profile: UserProfile }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { submit, Controller, form } = UpdateProfileUserController({
    profile,
    onSuccess: () => {
      setOpen(false);
      toast.success('Berhasil Update Data', { position: 'top-center' });
      router.refresh();
    },
  });
  const {
    formState: { errors, isSubmitting },
  } = form;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="red">
          Edit Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm" onOpenAutoFocus={(e) => e.preventDefault()}>
        <form onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Lakukan perubahan pada profil Anda di sini. Klik simpan setelah selesai.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Controller control={form.control} name="name" render={({ field }) => <UpdateProfileForm name={field.value ?? ''} onNamechange={field.onChange} Data={profile.name ?? ''} formError={errors.name?.message} />} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <div className="mt-3">
              <LoadingButton variant={'red'} isLoading={isSubmitting} type="submit">
                {isSubmitting ? 'Memuat...' : 'Simpan Perubahan'}
              </LoadingButton>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
