'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export function ProcessingScreen({ formationId }: { formationId: string }) {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => router.refresh(), 3000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'var(--green-deep)', paddingTop: '64px' }}
    >
      <div className="text-center px-6">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'rgba(82,183,136,0.15)' }}
        >
          <svg className="animate-spin w-8 h-8" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="rgba(248,244,238,0.2)" strokeWidth="3" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--gold-light)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <p
          className="text-2xl font-light mb-3"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
        >
          Paiement en cours de traitement…
        </p>
        <p className="text-sm mb-8" style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-body)' }}>
          Votre accès sera disponible dans quelques secondes.
        </p>
        <Link
          href={`/formation`}
          className="text-sm"
          style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)' }}
        >
          ← Retour à la formation
        </Link>
      </div>
    </div>
  )
}
