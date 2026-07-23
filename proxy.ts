import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Routes nécessitant d'être connecté
const AUTH_ROUTES = ['/compte']

// Routes nécessitant le rôle admin
const ADMIN_ROUTES = ['/admin']

// /formations/[id]/videos et sous-chemins
function isFormationVideoRoute(pathname: string) {
  return /^\/formations\/[^/]+\/videos/.test(pathname)
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          )
        },
      },
    }
  )

  // Rafraîchit la session — aucun code entre createServerClient et getUser()
  const { data: { user } } = await supabase.auth.getUser()

  const needsAuth =
    AUTH_ROUTES.some(r => pathname.startsWith(r)) || isFormationVideoRoute(pathname)
  const needsAdmin = ADMIN_ROUTES.some(r => pathname.startsWith(r))

  // Redirige vers login si non connecté
  if ((needsAuth || needsAdmin) && !user) {
    const loginUrl = new URL('/auth/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Vérifie le rôle admin dans profiles (RLS : l'utilisateur lit sa propre ligne)
  if (needsAdmin && user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
