import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_PATHS = ['/public', '/_next', '/favicon.ico'];
const ADMIN_PATHS = ['/admin'];
const USER_PATHS = ['/users'];

export function middleware(request: NextRequest) {
  const DEV_MODE = false; //ubah ke false kalau auth sudah aktif

  if (DEV_MODE) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // ✅ allow public
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // 🔥 SAMAKAN NAMA COOKIE
  const token = request.cookies.get('accessToken')?.value;
  const role = request.cookies.get('role')?.value;

  // ❌ belum login
  if (!token) {
    return NextResponse.redirect(new URL('/public/auth', request.url));
  }

  // 🔐 admin only
  if (ADMIN_PATHS.some((p) => pathname.startsWith(p)) && role !== 'admin') {
    return NextResponse.redirect(new URL('/users/dashboard', request.url));
  }

  // 🔐 user only
  if (USER_PATHS.some((p) => pathname.startsWith(p)) && role === 'admin') {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/users/:path*', '/admin/:path*'],
};