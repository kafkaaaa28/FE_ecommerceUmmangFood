import { Calendar } from 'lucide-react';

import { CardContent } from '@/components/ui/card';
import { formatDateID } from '@/lib/utils/format';
import { DialogEditProfile } from '../dialog/DialogEditProfile';
import { UserProfile } from '../../types';
import { ProfileAvatarSection } from '../section/ProfileAvatarSection';

type Props = {
  profile: UserProfile;
  onProfileUpdated: (patch: Partial<UserProfile>) => void;
};

export function ProfileHeader({ profile, onProfileUpdated }: Props) {
  return (
    <section aria-label="Header profil" className="relative overflow-hidden rounded-2xl border bg-card">
      <div className="relative h-44 md:h-56">
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <CardContent className="relative px-4 pb-5 pt-0 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <ProfileAvatarSection name={profile.name ?? 'user'} image={profile.image} />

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

          <DialogEditProfile profile={profile} onUpdated={(name) => onProfileUpdated({ name })} />
        </div>
      </CardContent>
    </section>
  );
}
