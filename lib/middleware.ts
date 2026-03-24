import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getFirebaseSession } from '@/lib/auth/session-firebase';

const protectedRoutes = '/dashboard';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtectedRoute =
    pathname.startsWith(protectedRoutes) || pathname.startsWith('/onboarding');
  const isAuthRoute = pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up');

  // Check for Firebase session
  const session = await getFirebaseSession();

  // Redirect to sign-in if accessing protected route without session
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // Redirect to dashboard if already logged in and trying to access auth pages
  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
  runtime: 'nodejs'
};
