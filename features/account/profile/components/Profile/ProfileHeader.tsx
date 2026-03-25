import Image from 'next/image';
import { Camera, Calendar, Star, Award } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CardContent } from '@/components/ui/card';
import type { UserProfile } from '../types';
import { formatDateID } from '@/lib/utils/format';

export function ProfileHeader({ profile }: { profile: any }) {
  return (
    <section aria-label="Header profil" className="relative overflow-hidden rounded-2xl border bg-card">
      <div className="relative h-44 md:h-56">
        {profile.coverUrl ? <Image src={profile.coverUrl} alt={`Cover ${profile.name}`} fill className="object-cover" priority /> : <div className="h-full w-full bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5" />}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <CardContent className="relative px-4 pb-5 pt-0 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="relative -mt-10">
              <Avatar className="h-24 w-24 border-4 border-background shadow-lg md:h-28 md:w-28">
                <AvatarImage src={profile.image ?? 'https://github.com/shadcn.png'} alt={profile.name} />
                <AvatarFallback>{profile?.name ? profile.name.slice(0, 2).toUpperCase() : 'User'}</AvatarFallback>{' '}
              </Avatar>

              <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-md">
                <Camera className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{profile.email}</p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Bergabung {formatDateID(profile.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <Button variant={'red'}>Edit Profil</Button>
        </div>
      </CardContent>
    </section>
  );
}
