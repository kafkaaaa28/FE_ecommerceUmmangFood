import { NextRequest, NextResponse } from 'next/server';
import { apiFetchwithAuth } from '@/lib/utils/api/express.server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await apiFetchwithAuth('/user/requestOtp-phone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error('POST /user/requestOtp-phone error:', error);

    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
