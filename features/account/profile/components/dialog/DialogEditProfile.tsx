'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FieldGroup } from '@/components/ui/field';
import { UserProfile } from '../../types';
import { UpdateProfileUserController } from '../../controllers/UpdateProfileUserController';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { UpdateProfileForm } from '../form/UpdateProfileForm';
import { LoadingButton } from '@/components/common/ButtonLoading';
type Props = {
  profile: UserProfile;
  onUpdated?: (name: string) => void;
};

export function DialogEditProfile({ profile, onUpdated }: Props) {
  const [open, setOpen] = useState(false);

  const onSuccess = (name: string) => {
    setOpen(false);
    onUpdated?.(name);
    toast.success('Berhasil Update Profile', { position: 'top-center' });
  };

  const updateProfileController = UpdateProfileUserController({
    profile,
    onSuccess,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) {
          updateProfileController.form.reset({
            name: profile.name ?? '',
          });
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="red">Edit Profile</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Lakukan perubahan pada profil Anda di sini. Klik simpan setelah selesai.</DialogDescription>
        </DialogHeader>

        <form onSubmit={updateProfileController.submit}>
          <FieldGroup>
            <UpdateProfileForm form={updateProfileController.form} />
          </FieldGroup>

          <DialogFooter className="mt-4">
            <LoadingButton isLoading={updateProfileController.submitting} type="submit" variant="red">
              {updateProfileController.submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
