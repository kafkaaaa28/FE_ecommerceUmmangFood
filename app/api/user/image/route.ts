import { NextRequest, NextResponse } from 'next/server';
import { apiFetchwithAuth } from '@/lib/utils/api/express.server';

export async function PATCH(req: NextRequest) {
  try {
    const formData = await req.formData();

    const result = await apiFetchwithAuth('/user/image', {
      method: 'PATCH',
      body: formData,
    });

    return NextResponse.json(result.data, {
      status: result.status ?? 200,
    });
  } catch (error) {
    console.error('PATCH /user/image error:', error);

    return NextResponse.json({ ok: false, message: 'Internal server error' }, { status: 500 });
  }
}
