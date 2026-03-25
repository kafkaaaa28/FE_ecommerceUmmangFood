import { NextRequest, NextResponse } from 'next/server';
import { apiFetchWithAuth } from '@/lib/fecthapiwithauth';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await apiFetchWithAuth('/user/verifyOtp-phone', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  console.log('result', result);
  console.log('result.data', result.data);
  console.log('typeof result.data', typeof result.data);
  return NextResponse.json(result.data, { status: result.status });
}
