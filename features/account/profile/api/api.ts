import { apiFetch } from '@/lib/express.server';
import { apiFetchWithAuth } from '@/lib/fecthapiwithauth';

export async function getUserProfile() {
  try {
    const response = await apiFetchWithAuth('/user/me', {
      method: 'GET',
    });
    if (response.status === 401) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Failed to fetch user profile');
    }
    return response.data;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
}
