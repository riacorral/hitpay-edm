import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const isAuthenticated = !!req.auth;
  const path = req.nextUrl.pathname;
  const isAuthPath = path.startsWith('/auth');
  const isApiAuth = path.startsWith('/api/auth');

  if (!isAuthenticated && !isAuthPath && !isApiAuth) {
    const signin = new URL('/auth/signin', req.url);
    // Party players should land back on /party after signing in
    if (path.startsWith('/party')) signin.searchParams.set('callbackUrl', path);
    return NextResponse.redirect(signin);
  }
  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public/).*)'],
};
