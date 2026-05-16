import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const PUBLIC_ROUTES = ['/', '/login', '/register', '/reset-password', '/landing']

function isPublicPath(pathname: string): boolean {
  if (pathname.startsWith('/legal')) return true
  if (pathname.startsWith('/api/')) return true
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  )
}

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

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
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Toujours utiliser getUser() (valide côté serveur) et jamais getSession()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // Redirige les utilisateurs déjà connectés vers /home depuis les pages auth
  if (user && (pathname === '/login' || pathname === '/register')) {
    const url = request.nextUrl.clone()
    url.pathname = '/home'
    return NextResponse.redirect(url)
  }

  // Protège toutes les routes non-publiques
  if (!user && !isPublicPath(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Redirige les utilisateurs sans profil enfant vers l'onboarding
  const ONBOARDING_ROUTE = '/onboarding/child-profile'
  if (user && !isPublicPath(pathname) && pathname !== ONBOARDING_ROUTE) {
    const { data: children, error: childError } = await supabase
      .from('children')
      .select('id')
      .eq('user_id', user.id)
      .limit(1)

    if (!childError && (!children || children.length === 0)) {
      const url = request.nextUrl.clone()
      url.pathname = ONBOARDING_ROUTE
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|manifest.json|icons).*)'],
}
