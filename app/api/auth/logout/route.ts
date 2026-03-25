import { NextResponse, NextRequest } from 'next/server';
import { apiFetchWithAuth } from '@/lib/fecthapiwithauth';

export async function POST(req: NextRequest) {
  const result = await apiFetchWithAuth('/auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  return NextResponse.json({ ok: Boolean(result?.data?.ok) }, { status: result?.status ?? 200 });
}
