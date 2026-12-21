import { NextResponse, type NextRequest } from 'next/server';

// French is served at the root (rewritten to the [locale]=fr segment), English under /en.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === '/en' || path.startsWith('/en/')) return NextResponse.next();
  const url = request.nextUrl.clone();
  if (path === '/fr' || path.startsWith('/fr/')) {
    // The French segment is internal: /fr/... has its public address at the root.
    url.pathname = path.replace(/^\/fr/, '') || '/';
    return NextResponse.redirect(url, 308);
  }
  url.pathname = '/fr' + (path === '/' ? '' : path);
  return NextResponse.rewrite(url);
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
