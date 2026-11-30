import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifyAdminSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifyAdminSession(token, process.env.AUTH_SECRET);
  if (!session) {
    return NextResponse.json({ authenticated: false, email: null }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, email: session.sub }, { status: 200 });
}
