'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { uploadProfileUser } from '../../api/api.client';

type Props = {
  name: string;
  image?: string | null;
};

export function ProfileAvatarSection({ name, image }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handlePickImage = () => {
    if (isUploading) return;
    inputRef.current?.click();
  };

  const handleChangeFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const result = await uploadProfileUser(file);

      if (result?.status && result?.message) {
        toast.error(result.message, { position: 'top-center' });
        return;
      }

      toast.success('Foto profil berhasil diperbarui', { position: 'top-center' });
      router.refresh();
    } catch {
      toast.error('Gagal upload avatar', { position: 'top-center' });
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div className="relative -mt-10">
      <Avatar className="h-24 w-24 border-4 border-background shadow-lg md:h-28 md:w-28">
        <AvatarImage src={image ?? ''} alt={name} />
        <AvatarFallback>{name ? name.slice(0, 2).toUpperCase() : 'User'}</AvatarFallback>
      </Avatar>

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleChangeFile} />

      <Button type="button" size="icon" variant="secondary" className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-md" onClick={handlePickImage} disabled={isUploading}>
        <Camera className="h-4 w-4" />
      </Button>
    </div>
  );
}
