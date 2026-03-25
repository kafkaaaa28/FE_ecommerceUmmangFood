import { NextRequest, NextResponse } from 'next/server';
import { apiFetchWithAuth } from '@/lib/fecthapiwithauth';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await apiFetchWithAuth('/user/requestOtp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ ok: Boolean(result?.data?.ok) }, { status: result?.status ?? 200 });
}
