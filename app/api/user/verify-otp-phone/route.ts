import { NextRequest, NextResponse } from 'next/server';
import { apiFetchwithAuth } from '@/lib/utils/api/express.server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await apiFetchwithAuth('/user/verifyOtp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return NextResponse.json(result.data, { status: result.status });
}
