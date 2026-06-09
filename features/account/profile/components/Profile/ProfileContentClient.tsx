'use client';

import { useEffect, useState } from 'react';
import { ProfileHeader } from './ProfileHeader';
import { ProfileSidebar } from './ProfileSidebar';
import { ProfileTabs } from './ProfileTabs';
import type { UserProfile } from '../../types';

export function ProfileContentClient({ profile: initialProfile }: { profile: UserProfile }) {
  const [profile, setProfile] = useState(initialProfile);

  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);

  return (
    <div className="flex flex-col gap-10 lg:flex-row">
      <aside className="order-2 lg:order-1 lg:w-1/4">
        <ProfileSidebar profile={profile} />
      </aside>

      <section className="order-1 space-y-6 lg:order-2 lg:w-3/4">
        <ProfileHeader
          profile={profile}
          onProfileUpdated={(patch) => {
            setProfile((prev) => ({ ...prev, ...patch }));
          }}
        />
        <ProfileTabs profile={profile} />
      </section>
    </div>
  );
}
