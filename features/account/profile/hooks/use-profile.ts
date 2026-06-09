import { useQuery } from '@tanstack/react-query';
import { getUserById } from '../api/api.client';
import { UserByIdResponse } from '../types';

export const profileKeys = {
  all: ['profile'] as const,
  detail: (id: string) => ['profile', 'detail', id] as const,
};
export const useGetUserById = (id: string) =>
  useQuery<UserByIdResponse>({
    queryKey: profileKeys.detail(id),
    queryFn: () => getUserById(id),
    refetchOnWindowFocus: false,
  });
