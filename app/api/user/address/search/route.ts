import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth/auth.config';
import axios from 'axios';

const apiUrl = process.env.API_URL;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query');
    const session = await auth();

    if (!query || query.trim().length < 3) {
      return NextResponse.json({ ok: false, message: 'Query minimal 3 karakter' }, { status: 400 });
    }

    const res = await axios.get(`${apiUrl}/addresses/search-subdistricts`, {
      headers: {
        Authorization: `Bearer ${session?.accessToken}`,
      },
      params: {
        keyword: query.trim(),
        limit: 20,
      },
    });

    return NextResponse.json({
      ok: true,
      data: res.data,
    });
  } catch (error: any) {
    console.error('SEARCH ADDRESS ERROR:', error?.response?.data || error);

    const status = error?.response?.status || 500;
    const message = error?.response?.data?.message || error?.response?.data?.error || 'Gagal mengambil data lokasi';

    return NextResponse.json(
      {
        ok: false,
        message,
      },
      { status },
    );
  }
}
