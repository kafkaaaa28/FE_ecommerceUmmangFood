import { NextResponse, NextRequest } from 'next/server';
import { apiFetchwithAuth } from '@/lib/utils/api/express.server';

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    const result = await apiFetchwithAuth('/user/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    return NextResponse.json(result.data, {
      status: result.status ?? (result?.data?.ok ? 200 : 400),
    });
  } catch (error) {
    console.error('PUT /user/me error:', error);

    return NextResponse.json({ ok: false, message: 'Internal server error' }, { status: 500 });
  }
}
