import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/gate', '/api/verify-age', '/_next', '/favicon.ico']
const PREMIUM_PREFIX = '/premium'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow static assets and public paths
  if (PUBLIC_PATHS.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  const ageVerified = request.cookies.get('age_verified')?.value === '1'
  const hasPass     = request.cookies.get('waifuverse_pass')?.value === '1'

  // Unverified age → gate
  if (!ageVerified) {
    const url = request.nextUrl.clone()
    url.pathname = '/gate'
    return NextResponse.redirect(url)
  }

  // Premium route without pass → pass landing (not checkout, to avoid redirect loop)
  if (pathname.startsWith(PREMIUM_PREFIX) && pathname !== PREMIUM_PREFIX && pathname !== `${PREMIUM_PREFIX}/` && !hasPass) {
    const url = request.nextUrl.clone()
    url.pathname = '/premium'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
