'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LogOut, BookOpen, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function MemberHeaderClient({ firstName }: { firstName: string | null }) {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        background: 'var(--green-deep)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center justify-between">

        {/* Logo + fil d'Ariane */}
        <div className="flex items-center gap-2" style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-body)' }}>
          <Link
            href="/"
            className="text-sm font-light transition-colors hover:text-white"
            style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}
          >
            PEB<em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>+</em>
          </Link>
          <ChevronRight size={13} strokeWidth={1.5} />
          <span className="text-sm" style={{ color: 'rgba(248,244,238,0.6)' }}>
            Mon espace
          </span>
        </div>

        {/* Actions membre */}
        <div className="flex items-center gap-1">

          {/* Mes formations */}
          <Link
            href="/compte"
            className="flex items-center gap-2 px-3 py-2 rounded-sm text-sm transition-colors hover:bg-white/10"
            style={{ color: 'rgba(248,244,238,0.8)', fontFamily: 'var(--font-body)' }}
          >
            <BookOpen size={14} />
            <span className="hidden sm:inline">Mes formations</span>
          </Link>

          {/* Séparateur */}
          <div className="w-px h-4 mx-1" style={{ background: 'rgba(255,255,255,0.12)' }} />

          {/* Prénom */}
          {firstName && (
            <span
              className="px-3 py-1.5 text-sm font-medium rounded-sm"
              style={{
                background: 'rgba(201,151,42,0.18)',
                color: 'var(--gold-light)',
                fontFamily: 'var(--font-body)',
              }}
            >
              {firstName}
            </span>
          )}

          {/* Déconnecter */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 px-3 py-2 rounded-sm text-sm transition-colors hover:bg-white/10 ml-1"
            style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-body)', cursor: 'pointer', background: 'transparent', border: 'none' }}
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">Déconnecter</span>
          </button>
        </div>
      </div>
    </header>
  )
}
