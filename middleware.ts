import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? 'ostazna.com';
const RESERVED = new Set(['app', 'admin', 'www', 'api', 'cdn', 'static', 'assets']);

const PROTECTED_PREFIXES = [
  '/dashboard', '/students', '/groups', '/schedule', '/attendance',
  '/finance', '/notifications', '/settings', '/onboarding',
  '/exams', '/reports', '/cms', '/parent', '/student', '/data-export',
];
const AUTH_ROUTES = new Set(['/login', '/register', '/forgot-password']);
// Routes that authenticated users SHOULD still be able to visit (do not bounce to /dashboard).
const AUTH_PASSTHROUGH = new Set(['/verify']);

export async function middleware(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const url = request.nextUrl;
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase();
  const path = url.pathname;

  // Resolve subdomain (anything before .ostazna.com that isn't reserved)
  let subdomain: string | null = null;
  if (host.endsWith(`.${ROOT_DOMAIN}`)) {
    const candidate = host.slice(0, -1 - ROOT_DOMAIN.length);
    if (candidate && !RESERVED.has(candidate)) subdomain = candidate;
  }

  // Admin host (admin.ostazna.com) → only admins; gate at /admin/*
  if (host === `admin.${ROOT_DOMAIN}` || path.startsWith('/admin')) {
    if (!user) return NextResponse.redirect(new URL('/login', request.url));
    // Role enforcement happens in the (admin) layout via DB lookup; middleware just ensures auth.
  }

  // Protected teacher routes
  if (PROTECTED_PREFIXES.some(p => path === p || path.startsWith(p + '/'))) {
    if (!user) {
      const login = new URL('/login', request.url);
      login.searchParams.set('next', path);
      return NextResponse.redirect(login);
    }
  }

  // Authenticated user visiting auth pages → bounce to dashboard
  // (skip /auth/callback OAuth handler and the /verify confirmation screen)
  if (user && AUTH_ROUTES.has(path) && !AUTH_PASSTHROUGH.has(path)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Never interfere with the auth callback route — it must complete the code exchange.
  if (path.startsWith('/auth/')) return response;

  // Block direct access to the internal /s/* path on the apex host.
  if (!subdomain && path.startsWith('/s/')) {
    return NextResponse.rewrite(new URL('/404', request.url));
  }

  // Teacher subdomain rewrite to /s/<subdomain>/...
  if (subdomain && !path.startsWith('/api') && !path.startsWith('/_next')) {
    const rewritten = new URL(`/s/${subdomain}${path}`, request.url);
    return NextResponse.rewrite(rewritten, { headers: response.headers });
  }

  // Custom-domain rewrite: only for real public domains pointed at the VPS.
  // Skip localhost / IPs / dotless hosts so dev (localhost:3000) and Vercel previews
  // hit the apex routes correctly.
  const isPlatformHost = host === ROOT_DOMAIN || host.endsWith(`.${ROOT_DOMAIN}`);
  const isRealDomain =
    host.includes('.') &&
    !/^[\d.]+$/.test(host) &&
    host !== 'localhost' &&
    !host.endsWith('.local') &&
    !host.endsWith('.localhost');
  if (!isPlatformHost && isRealDomain && !path.startsWith('/api') && !path.startsWith('/_next')) {
    const rewritten = new URL(`/s/${encodeURIComponent('@host:' + host)}${path}`, request.url);
    return NextResponse.rewrite(rewritten, { headers: response.headers });
  }

  return response;
}

export const config = {
  matcher: [
    // Skip Next internals + static + image optimisation
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|avif)).*)',
  ],
};
