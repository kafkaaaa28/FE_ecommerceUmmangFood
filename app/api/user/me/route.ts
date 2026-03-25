import { NextResponse } from 'next/server';
import { apiFetchWithAuth } from '@/lib/fecthapiwithauth';

export async function GET() {
  const result = await apiFetchWithAuth('/user/me', { method: 'GET' });
  return NextResponse.json(result.data, { status: result.status });
}
