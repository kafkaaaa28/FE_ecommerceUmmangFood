import { NextRequest, NextResponse } from 'next/server';
import { auth, signOut } from '@/auth/auth.config';

const apiUrl = process.env.API_URL;

export async function POST(req: NextRequest) {
  if (!apiUrl) {
    return NextResponse.json({ ok: false, message: 'API_URL is not defined' }, { status: 500 });
  }

  const session = await auth();

  let backendOk = true;
  let backendStatus = 200;

  try {
    const result = await fetch(`${apiUrl}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(session?.accessToken ? { Authorization: `Bearer ${session.accessToken}` } : {}),
      },
      cache: 'no-store',
    });

    backendOk = result.ok;
    backendStatus = result.status;
  } catch (error) {
    backendOk = false;
    backendStatus = 500;
    console.error('BACKEND_LOGOUT_FAILED', error);
  }

  await signOut({ redirect: false });

  return NextResponse.json({ ok: backendOk }, { status: backendStatus });
}
