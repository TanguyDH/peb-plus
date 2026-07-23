import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { BuyButton } from './BuyButton'
import { CheckCircle2, Play, Lock, ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('formations')
    .select('title, description')
    .eq('id', id)
    .eq('is_published', true)
    .single()

  if (!data) return { title: 'Formation | PEB+' }
  return {
    title: `${data.title} | PEB+`,
    description: data.description ?? undefined,
  }
}

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',')
}

function formatPriceHT(cents: number) {
  return ((cents / 100) / 1.21).toFixed(2).replace('.', ',')
}

export default async function FormationDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  // Charge la formation
  const { data: formation } = await supabase
    .from('formations')
    .select('id, title, description, price_cents')
    .eq('id', id)
    .eq('is_published', true)
    .single()

  if (!formation) notFound()

  // Vérifie la session et l'accès
  const { data: { user } } = await supabase.auth.getUser()

  let hasAccess = false
  if (user) {
    const { data: access } = await supabase
      .from('formation_access')
      .select('id')
      .eq('user_id', user.id)
      .eq('formation_id', id)
      .maybeSingle()
    hasAccess = !!access
  }

  // Compte les vidéos disponibles
  const { count: videoCount } = await supabase
    .from('formation_videos')
    .select('id', { count: 'exact', head: true })
    .eq('formation_id', id)

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-0 lg:pt-44 overflow-hidden noise-overlay"
        style={{ background: 'var(--green-deep)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 80% 30%, rgba(201,151,42,0.1) 0%, transparent 60%), radial-gradient(ellipse 70% 60% at 10% 60%, rgba(82,183,136,0.12) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          {/* Fil d'Ariane */}
          <Link
            href="/formations"
            className="inline-flex items-center gap-2 text-sm mb-10 opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-body)' }}
          >
            <ArrowLeft size={14} />
            Toutes les formations
          </Link>

          <div className="grid lg:grid-cols-5 gap-12 pb-0">
            {/* Titre + infos — 3 colonnes */}
            <div className="lg:col-span-3 pb-20 lg:pb-32">
              <p className="section-label mb-4" style={{ color: 'var(--gold-light)' }}>
                Formation en ligne
              </p>
              <h1
                className="text-4xl lg:text-6xl font-light leading-tight mb-6"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
              >
                {formation.title}
              </h1>
              {formation.description && (
                <p
                  className="text-base leading-relaxed max-w-lg"
                  style={{ color: 'rgba(248,244,238,0.75)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  {formation.description}
                </p>
              )}

              {/* Chips */}
              {videoCount !== null && videoCount > 0 && (
                <div className="flex flex-wrap gap-3 mt-8">
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs"
                    style={{
                      background: 'rgba(248,244,238,0.08)',
                      border: '1px solid rgba(248,244,238,0.15)',
                      color: 'rgba(248,244,238,0.8)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    <Play size={12} style={{ color: 'var(--gold-light)' }} />
                    {videoCount} vidéo{videoCount > 1 ? 's' : ''}
                  </div>
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs"
                    style={{
                      background: 'rgba(248,244,238,0.08)',
                      border: '1px solid rgba(248,244,238,0.15)',
                      color: 'rgba(248,244,238,0.8)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    <Lock size={12} style={{ color: 'var(--gold-light)' }} />
                    Accès à vie
                  </div>
                </div>
              )}
            </div>

            {/* Carte d'achat — 2 colonnes, déborde sur la section suivante */}
            <div className="lg:col-span-2 lg:translate-y-8">
              <div
                className="rounded-sm p-8 sticky top-28"
                style={{
                  background: 'var(--white)',
                  boxShadow: '0 8px 48px rgba(26,60,46,0.18)',
                }}
              >
                {/* Prix */}
                <div className="mb-6">
                  <p className="text-sm mb-1" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                    Accès complet à la formation
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-4xl font-semibold"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                    >
                      €{formatPrice(formation.price_cents)}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--gray-warm)' }}>TVA incl.</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                    soit €{formatPriceHT(formation.price_cents)} HTVA (TVA 21%)
                  </p>
                </div>

                <div className="rule-accent mb-6" />

                {/* CTA selon l'état de l'utilisateur */}
                {hasAccess ? (
                  <Link
                    href={`/formations/${id}/videos`}
                    className="btn-primary w-full inline-flex items-center justify-center gap-2"
                  >
                    <Play size={15} />
                    <span>Accéder aux vidéos</span>
                  </Link>
                ) : user ? (
                  <BuyButton formationId={formation.id} />
                ) : (
                  <Link
                    href={`/auth/login?redirect=/formations/${id}`}
                    className="btn-gold w-full inline-flex items-center justify-center gap-2"
                  >
                    <span>Acheter la formation</span>
                  </Link>
                )}

                {/* Garanties */}
                <div className="mt-6 flex flex-col gap-3">
                  {[
                    'Paiement 100% sécurisé via Stripe',
                    'Accès immédiat après paiement',
                    'Visionnage illimité, à votre rythme',
                    'Facture TVA belge incluse',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={14} style={{ color: 'var(--green-mid)', flexShrink: 0 }} />
                      <span
                        className="text-xs"
                        style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contenu de la formation */}
      <section className="py-24 lg:py-36" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="section-label mb-3">Programme</p>
            <div className="rule-accent mb-6" />
            <h2
              className="text-4xl font-light mb-8"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              Ce que vous allez apprendre
            </h2>
            <div className="flex flex-col gap-4">
              {[
                'Comprendre les bases du calcul PEB et les facteurs qui influencent votre score',
                'Identifier les postes de déperdition énergétique dans votre logement',
                'Hiérarchiser les travaux selon leur impact réel sur le score PEB',
                'Déchiffrer votre certificat PEB actuel et en extraire les informations utiles',
                'Connaître les aides et primes disponibles en Région wallonne',
                'Éviter les erreurs fréquentes lors des rénovations énergétiques',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    style={{ color: 'var(--green-mid)', marginTop: 2, flexShrink: 0 }}
                  />
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--charcoal-mid)' }}
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA bas de page */}
      {!hasAccess && (
        <section
          className="py-20 relative overflow-hidden noise-overlay"
          style={{ background: 'var(--green-deep)' }}
        >
          <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
            <h2
              className="text-3xl font-light mb-4"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
            >
              Prêt(e) à commencer ?
            </h2>
            <p className="text-sm mb-8" style={{ color: 'rgba(248,244,238,0.7)', fontFamily: 'var(--font-body)' }}>
              Accès immédiat après paiement. €{formatPrice(formation.price_cents)} TVA incluse.
            </p>
            {user ? (
              <BuyButton formationId={formation.id} />
            ) : (
              <Link
                href={`/auth/login?redirect=/formations/${id}`}
                className="btn-gold inline-block"
              >
                Acheter la formation
              </Link>
            )}
          </div>
        </section>
      )}
    </>
  )
}
