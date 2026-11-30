import { NextResponse, type NextRequest } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  signAdminSession,
  verifyConstantTimeString,
} from '@/lib/auth';
import { loginSchema } from '@/lib/validation';

const attemptsByIp = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS_PER_MINUTE = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const current = attemptsByIp.get(ip);
  if (!current || now > current.resetAt) {
    attemptsByIp.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (current.count >= MAX_ATTEMPTS_PER_MINUTE) {
    return false;
  }
  current.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const expectedEmail = process.env.ADMIN_EMAIL?.trim();
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const authSecret = process.env.AUTH_SECRET;

  if (!expectedEmail || !expectedPassword || !authSecret) {
    return NextResponse.json(
      { error: 'Autentikasi admin belum dikonfigurasi pada environment server.' },
      { status: 503 }
    );
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Terlalu banyak percobaan masuk. Tunggu satu menit.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Format permintaan tidak valid.' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Email atau kata sandi tidak valid.' },
      { status: 400 }
    );
  }

  const [emailMatch, passMatch] = await Promise.all([
    verifyConstantTimeString(parsed.data.email.toLowerCase(), expectedEmail.toLowerCase()),
    verifyConstantTimeString(parsed.data.password, expectedPassword),
  ]);

  if (!emailMatch || !passMatch) {
    return NextResponse.json(
      { error: 'Email atau kata sandi tidak valid.' },
      { status: 401 }
    );
  }

  const token = await signAdminSession(expectedEmail, authSecret);
  const response = NextResponse.json({ ok: true, email: expectedEmail }, { status: 200 });

  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });

  return response;
}
