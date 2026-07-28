import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Play, BookOpen, ArrowRight, ShoppingBag } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mon espace | PEB+',
  description: 'Accédez à vos formations PEB+ achetées.',
}

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',')
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-BE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function ComptePage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/compte')

  // Charge le profil et les accès en parallèle
  const [{ data: profile }, { data: accesses }] = await Promise.all([
    supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .single(),
    supabase
      .from('formation_access')
      .select(`
        id,
        granted_at,
        formations (
          id,
          title,
          description,
          price_cents
        )
      `)
      .eq('user_id', user.id)
      .order('granted_at', { ascending: false }),
  ])

  const firstName = profile?.full_name?.split(' ')[0] ?? 'vous'

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-24 pb-20 lg:pt-28 lg:pb-24 overflow-hidden noise-overlay"
        style={{ background: 'var(--green-deep)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 80% 40%, rgba(201,151,42,0.08) 0%, transparent 60%), radial-gradient(ellipse 70% 60% at 10% 60%, rgba(82,183,136,0.1) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <p className="section-label mb-4" style={{ color: 'var(--gold-light)' }}>
            Espace membre
          </p>
          <h1
            className="text-4xl lg:text-6xl font-light leading-tight mb-3"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Bonjour,{' '}
            <em style={{ color: 'var(--gold-light)' }}>{firstName}</em>
          </h1>
          <p
            className="text-base"
            style={{ color: 'rgba(248,244,238,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            {accesses && accesses.length > 0
              ? `${accesses.length} formation${accesses.length > 1 ? 's' : ''} dans votre espace`
              : 'Votre espace formation personnel'}
          </p>
        </div>
      </section>

      {/* Contenu */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Aucun achat */}
          {(!accesses || accesses.length === 0) && (
            <div className="text-center py-20">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
                style={{ background: 'var(--green-pale)' }}
              >
                <ShoppingBag size={32} style={{ color: 'var(--green-mid)' }} />
              </div>
              <h2
                className="text-3xl font-light mb-4"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
              >
                Aucune formation pour l&apos;instant
              </h2>
              <p
                className="text-sm mb-10 max-w-sm mx-auto leading-relaxed"
                style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
              >
                Découvrez notre catalogue de formations et améliorez vos connaissances sur la performance énergétique.
              </p>
              <Link href="/formations" className="btn-primary">
                <span>Voir les formations</span>
              </Link>
            </div>
          )}

          {/* Liste des formations */}
          {accesses && accesses.length > 0 && (
            <>
              <div className="mb-10">
                <p className="section-label mb-3">Mes formations</p>
                <div className="rule-accent mb-5" />
                <h2
                  className="text-4xl font-light"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                >
                  Vos accès actifs
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {accesses.map((access) => {
                  const formation = Array.isArray(access.formations)
                    ? access.formations[0]
                    : access.formations
                  if (!formation) return null

                  return (
                    <article
                      key={access.id}
                      className="flex flex-col rounded-sm overflow-hidden"
                      style={{
                        background: 'var(--white)',
                        border: '1px solid rgba(26,60,46,0.07)',
                        boxShadow: '0 2px 16px rgba(26,60,46,0.05)',
                      }}
                    >
                      {/* Bandeau vert */}
                      <div className="h-1.5" style={{ background: 'var(--green-mid)' }} />

                      <div className="flex flex-col flex-1 p-7">
                        {/* Badge accès */}
                        <div className="flex items-center gap-2 mb-5">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: 'var(--green-light)' }}
                          />
                          <span
                            className="text-xs font-semibold uppercase tracking-wider"
                            style={{ color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}
                          >
                            Accès actif
                          </span>
                        </div>

                        {/* Titre */}
                        <h3
                          className="text-2xl font-light leading-snug mb-3 flex-1"
                          style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                        >
                          {formation.title}
                        </h3>

                        {/* Description courte */}
                        {formation.description && (
                          <p
                            className="text-sm leading-relaxed mb-5"
                            style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
                          >
                            {formation.description.slice(0, 100)}
                            {formation.description.length > 100 ? '…' : ''}
                          </p>
                        )}

                        {/* Date d'achat */}
                        <p
                          className="text-xs mb-6"
                          style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
                        >
                          Acheté le {formatDate(access.granted_at)}
                        </p>

                        {/* CTA */}
                        <Link
                          href={`/formations/${formation.id}/videos`}
                          className="btn-primary w-full"
                          style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        >
                          <Play size={14} style={{ flexShrink: 0 }} />
                          <span>Accéder aux vidéos</span>
                        </Link>
                      </div>
                    </article>
                  )
                })}
              </div>

              {/* Lien catalogue */}
              <div
                className="flex items-center justify-between p-6 rounded-sm"
                style={{ background: 'var(--cream-dark)', border: '1px solid rgba(26,60,46,0.06)' }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{ background: 'var(--green-pale)' }}
                  >
                    <BookOpen size={18} style={{ color: 'var(--green-mid)' }} />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--charcoal)' }}
                    >
                      D&apos;autres formations vous intéressent ?
                    </p>
                    <p className="text-xs" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                      Consultez notre catalogue complet.
                    </p>
                  </div>
                </div>
                <Link
                  href="/formations"
                  className="hidden sm:inline-flex items-center gap-2 text-sm font-medium group"
                  style={{ color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}
                >
                  Voir les formations
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
