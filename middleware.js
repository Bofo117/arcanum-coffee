import { NextResponse } from 'next/server'

export function middleware(request) {
  // Protect admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Skip API routes - they'll handle their own auth
    if (request.nextUrl.pathname.startsWith('/api/admin')) {
      return NextResponse.next()
    }
    
    const authCookie = request.cookies.get('admin_auth')
    
    if (!authCookie || authCookie.value !== 'true') {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*'
}