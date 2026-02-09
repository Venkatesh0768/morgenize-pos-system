import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Redirect logged-in admins from home page to their dashboards
  if (url.pathname === '/' && user) {
    const role = user.user_metadata?.role
    if (role === 'super-admin') {
      return NextResponse.redirect(new URL('/super-admin', request.url))
    } else if (role === 'store-admin') {
      return NextResponse.redirect(new URL('/store-admin', request.url))
    }
  }

  // Public routes - allow access without authentication
  const publicRoutes = ['/', '/restaurant', '/cart']
  const isPublicRoute = publicRoutes.some(route => url.pathname === route || url.pathname.startsWith(route + '/'))
  
  if (isPublicRoute) {
    return response
  }

  // Auth routes - redirect if already logged in
  if (url.pathname.startsWith('/login') || url.pathname.startsWith('/signup')) {
    if (user) {
      const role = user.user_metadata?.role
      if (role === 'super-admin') {
        return NextResponse.redirect(new URL('/super-admin', request.url))
      } else if (role === 'store-admin') {
        return NextResponse.redirect(new URL('/store-admin', request.url))
      }
    }
    return response
  }

  // Protected admin routes
  if (url.pathname.startsWith('/super-admin')) {
    if (!user || user.user_metadata?.role !== 'super-admin') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  if (url.pathname.startsWith('/store-admin')) {
    if (!user || user.user_metadata?.role !== 'store-admin') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
