'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>
}) {
  const { redirect } = use(searchParams)
  const router = useRouter()
  const supabase = createClient()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // Si email confirmation activée, data.session est null
    if (!data.session) {
      setSuccess(true)
      setLoading(false)
      return
    }

    router.push(redirect || '/compte')
  }

  if (success) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4 py-24"
        style={{ background: 'var(--cream)' }}
      >
        <div className="w-full max-w-md text-center">
          <div
            className="rounded-sm px-10 py-12"
            style={{ background: 'var(--white)', boxShadow: '0 4px 40px rgba(26,60,46,0.08)' }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: 'var(--green-pale)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="var(--green-mid)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="section-label mb-3">Compte créé</p>
            <div className="rule-accent mx-auto mb-5" />
            <h1
              className="text-3xl font-light mb-4"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              Vérifiez votre email
            </h1>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--gray-warm)' }}>
              Un lien de confirmation a été envoyé à <strong style={{ color: 'var(--charcoal)' }}>{email}</strong>.
              Cliquez sur ce lien pour activer votre compte.
            </p>
            <Link href="/auth/login" className="btn-primary inline-block">
              <span>Aller à la connexion</span>
            </Link>
          </div>
        </div>
      </div>
    )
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
              Créer un compte
            </h1>
            <p className="mt-2 text-sm" style={{ color: 'var(--gray-warm)' }}>
              Accédez à vos formations après inscription.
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
                htmlFor="fullName"
                className="text-xs uppercase"
                style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', fontWeight: 600 }}
              >
                Nom complet
              </label>
              <input
                id="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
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
              <label
                htmlFor="email"
                className="text-xs uppercase"
                style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', fontWeight: 600 }}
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
              <label
                htmlFor="password"
                className="text-xs uppercase"
                style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', fontWeight: 600 }}
              >
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="new-password"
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
              <p className="text-xs" style={{ color: 'var(--gray-warm)' }}>Minimum 6 caractères</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="confirm"
                className="text-xs uppercase"
                style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', fontWeight: 600 }}
              >
                Confirmer le mot de passe
              </label>
              <input
                id="confirm"
                type="password"
                required
                autoComplete="new-password"
                minLength={6}
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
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
              <span>{loading ? 'Création…' : 'Créer mon compte'}</span>
            </button>
          </form>

          {/* Lien connexion */}
          <p
            className="mt-8 text-sm text-center"
            style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
          >
            Déjà un compte ?{' '}
            <Link
              href={`/auth/login${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              className="animated-underline font-medium"
              style={{ color: 'var(--green-mid)' }}
            >
              Se connecter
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
