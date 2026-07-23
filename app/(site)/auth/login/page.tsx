'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>
}) {
  const { redirect } = use(searchParams)
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(
        error.message === 'Invalid login credentials'
          ? 'Email ou mot de passe incorrect.'
          : error.message
      )
      setLoading(false)
      return
    }

    router.push(redirect || '/compte')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-24"
      style={{ background: 'var(--cream)' }}
    >
      <div className="w-full max-w-md">

        {/* Card */}
        <div
          className="rounded-sm px-10 py-12"
          style={{
            background: 'var(--white)',
            boxShadow: '0 4px 40px rgba(26,60,46,0.08)',
          }}
        >
          {/* Header card */}
          <div className="mb-8">
            <p className="section-label mb-3">Espace membre</p>
            <div className="rule-accent mb-5" />
            <h1
              className="text-4xl font-light"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              Connexion
            </h1>
            <p className="mt-2 text-sm" style={{ color: 'var(--gray-warm)' }}>
              Accédez à vos formations et ressources.
            </p>
          </div>

          {/* Erreur */}
          {error && (
            <div
              className="mb-6 px-4 py-3 rounded-sm text-sm"
              style={{
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#991B1B',
                fontFamily: 'var(--font-body)',
              }}
            >
              {error}
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-xs font-600 uppercase tracking-widest"
                style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em' }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-sm text-sm outline-none transition-all duration-200"
                style={{
                  border: '1.5px solid var(--cream-dark)',
                  background: 'var(--cream)',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--charcoal)',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--green-mid)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--cream-dark)' }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs uppercase"
                  style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', fontWeight: 600 }}
                >
                  Mot de passe
                </label>
              </div>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                minLength={6}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-sm text-sm outline-none transition-all duration-200"
                style={{
                  border: '1.5px solid var(--cream-dark)',
                  background: 'var(--cream)',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--charcoal)',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--green-mid)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--cream-dark)' }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2 text-center"
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              <span>{loading ? 'Connexion…' : 'Se connecter'}</span>
            </button>
          </form>

          {/* Lien inscription */}
          <p
            className="mt-8 text-sm text-center"
            style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
          >
            Pas encore de compte ?{' '}
            <Link
              href={`/auth/register${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              className="animated-underline font-medium"
              style={{ color: 'var(--green-mid)' }}
            >
              Créer un compte
            </Link>
          </p>
        </div>

        {/* Lien retour */}
        <p className="mt-6 text-center text-sm" style={{ color: 'var(--gray-warm)' }}>
          <Link href="/" className="animated-underline" style={{ color: 'var(--gray-warm)' }}>
            ← Retour à l&apos;accueil
          </Link>
        </p>
      </div>
    </div>
  )
}
