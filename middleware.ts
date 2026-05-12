import { NextResponse, type NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return NextResponse.next()

  const auth = req.headers.get('authorization')
  if (auth?.startsWith('Basic ')) {
    const decoded = atob(auth.slice(6))
    const [, pass] = decoded.split(':')
    if (pass === password) return NextResponse.next()
  }

  return new NextResponse('Auth required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="admin"' },
  })
}

export const config = {
  matcher: ['/admin/:path*'],
}
