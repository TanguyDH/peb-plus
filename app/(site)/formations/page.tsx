import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { BookOpen, ArrowRight, Euro } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Formations | PEB+',
  description: 'Apprenez à optimiser la performance énergétique de votre bien avec les formations en ligne PEB+.',
}

function formatPrice(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',')
}

export default async function FormationsPage() {
  const supabase = await createClient()

  const { data: formations } = await supabase
    .from('formations')
    .select('id, title, description, price_cents')
    .eq('is_published', true)
    .order('created_at', { ascending: true })

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden noise-overlay"
        style={{ background: 'var(--green-deep)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(201,151,42,0.1) 0%, transparent 60%), radial-gradient(ellipse 70% 60% at 20% 40%, rgba(82,183,136,0.12) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={20} style={{ color: 'var(--gold-light)' }} />
            <span className="section-label" style={{ color: 'var(--gold-light)' }}>
              Formations en ligne
            </span>
          </div>
          <h1
            className="text-5xl lg:text-7xl font-light leading-tight mb-6 max-w-3xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Maîtrisez{' '}
            <em style={{ color: 'var(--gold-light)' }}>votre performance</em>
            {' '}énergétique
          </h1>
          <p
            className="text-lg leading-relaxed max-w-xl"
            style={{ color: 'rgba(248,244,238,0.75)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            Des formations pratiques animées par un expert certifié PEB, accessibles à votre rythme.
          </p>
        </div>
      </section>

      {/* Grille des formations */}
      <section className="py-24 lg:py-36" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {!formations || formations.length === 0 ? (
            <div className="text-center py-24">
              <BookOpen size={40} className="mx-auto mb-6" style={{ color: 'var(--green-light)' }} />
              <h2
                className="text-3xl font-light mb-4"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
              >
                Formations bientôt disponibles
              </h2>
              <p className="text-sm mb-8" style={{ color: 'var(--gray-warm)' }}>
                Les premières formations sont en cours de préparation.
              </p>
              <Link href="/rendez-vous" className="btn-primary">
                <span>Être tenu informé</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-12">
                <p className="section-label mb-3">Catalogue</p>
                <div className="rule-accent mb-5" />
                <h2
                  className="text-4xl font-light"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                >
                  Nos formations disponibles
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {formations.map((formation) => (
                  <article
                    key={formation.id}
                    className="card-hover flex flex-col rounded-sm overflow-hidden"
                    style={{
                      background: 'var(--white)',
                      border: '1px solid rgba(26,60,46,0.07)',
                      boxShadow: '0 2px 16px rgba(26,60,46,0.05)',
                    }}
                  >
                    {/* Bandeau coloré */}
                    <div
                      className="h-2 w-full"
                      style={{ background: 'var(--green-mid)' }}
                    />

                    <div className="flex flex-col flex-1 p-8">
                      {/* Prix */}
                      <div className="flex items-center gap-1 mb-4">
                        <Euro size={14} style={{ color: 'var(--gold)' }} />
                        <span
                          className="text-2xl font-semibold"
                          style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
                        >
                          {formatPrice(formation.price_cents)}
                        </span>
                        <span className="text-xs ml-1" style={{ color: 'var(--gray-warm)' }}>
                          TVA incl.
                        </span>
                      </div>

                      {/* Titre */}
                      <h3
                        className="text-2xl font-light leading-snug mb-3"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                      >
                        {formation.title}
                      </h3>

                      {/* Description courte */}
                      <p
                        className="text-sm leading-relaxed flex-1 mb-8"
                        style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
                      >
                        {formation.description
                          ? formation.description.slice(0, 140) + (formation.description.length > 140 ? '…' : '')
                          : 'Découvrez cette formation et améliorez vos connaissances sur la performance énergétique.'}
                      </p>

                      {/* CTA */}
                      <Link
                        href={`/formations/${formation.id}`}
                        className="inline-flex items-center gap-2 text-sm font-medium group"
                        style={{ color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}
                      >
                        Découvrir
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Bande de réassurance */}
      <section className="py-16" style={{ background: 'var(--cream-dark)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { label: 'Accès à vie', desc: 'Regardez les vidéos à votre rythme, sans limite de temps.' },
              { label: 'Expert certifié', desc: 'Contenu créé par un certificateur PEB agréé en Région wallonne.' },
              { label: 'Paiement sécurisé', desc: 'Transaction via Stripe, TVA belge incluse dans le prix affiché.' },
            ].map((item) => (
              <div key={item.label}>
                <p
                  className="text-base font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                >
                  {item.label}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--gray-warm)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
