import { createClient } from '@/lib/supabase/server'
import { BuyButton } from '@/app/(site)/formations/[id]/BuyButton'
import { CheckCircle2, Clock, Video, Download, Award, ShieldCheck, Star } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Formation : Optimiser son PEB | PEB+',
  description:
    'Apprenez à optimiser la performance énergétique de votre bien grâce à notre formation vidéo en ligne animée par un expert certifié PEB.',
}

function fmtPrice(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',')
}

export default async function FormationPage() {
  const supabase = await createClient()

  // Récupère la première formation publiée
  const { data: formation } = await supabase
    .from('formations')
    .select('id, title, description, price_cents')
    .eq('is_published', true)
    .order('created_at', { ascending: true })
    .limit(1)
    .single()

  const user = formation ? (await supabase.auth.getUser()).data.user : null

  // Vérifie si l'utilisateur a déjà acheté
  let alreadyPurchased = false
  if (user && formation) {
    const { data: access } = await supabase
      .from('formation_access')
      .select('id')
      .eq('user_id', user.id)
      .eq('formation_id', formation.id)
      .maybeSingle()
    alreadyPurchased = !!access
  }

  const priceTTC = formation ? fmtPrice(formation.price_cents) : null
  const priceHTVA = formation ? fmtPrice(Math.round(formation.price_cents / 1.21)) : null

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
              'radial-gradient(ellipse 60% 80% at 85% 40%, rgba(201,151,42,0.12) 0%, transparent 55%), radial-gradient(ellipse 70% 60% at 15% 60%, rgba(82,183,136,0.1) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-16 lg:pb-20">

            {/* Texte */}
            <div>
              <p className="section-label mb-4" style={{ color: 'var(--gold-light)' }}>Formation en ligne</p>
              <h1
                className="text-5xl lg:text-6xl font-light leading-tight mb-6"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
              >
                Comment optimiser{' '}
                <em style={{ color: 'var(--gold-light)' }}>son PEB ?</em>
              </h1>
              <p
                className="text-lg leading-relaxed mb-10 max-w-lg"
                style={{ color: 'rgba(248,244,238,0.72)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                Tout ce qu'il faut savoir pour comprendre votre certificat PEB, identifier les leviers d'amélioration et prendre les bonnes décisions avant vos travaux.
              </p>

              {/* Chips */}
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Video, label: 'Vidéos à la demande' },
                  { icon: Clock, label: 'Accès à vie' },
                  { icon: Award, label: 'Expert certifié' },
                  { icon: Download, label: 'Ressources incluses' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-sm text-sm"
                    style={{
                      background: 'rgba(248,244,238,0.07)',
                      border: '1px solid rgba(248,244,238,0.13)',
                      color: 'rgba(248,244,238,0.75)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    <Icon size={13} style={{ color: 'var(--gold-light)' }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Carte prix — dépasse vers la section suivante */}
            <div className="lg:translate-y-16">
              <div
                className="rounded-sm overflow-hidden"
                style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                {/* Bandeau doré */}
                <div
                  className="px-7 py-3 flex items-center gap-2"
                  style={{ background: 'var(--gold)' }}
                >
                  <Star size={13} fill="white" style={{ color: 'white' }} />
                  <span className="text-xs font-semibold uppercase tracking-widest text-white" style={{ fontFamily: 'var(--font-body)' }}>
                    Accès complet
                  </span>
                </div>

                <div className="p-7" style={{ background: '#fff' }}>
                  <h2
                    className="text-2xl font-light mb-1 leading-snug"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                  >
                    {formation?.title ?? 'Formation PEB+'}
                  </h2>

                  {/* Prix */}
                  {priceTTC && (
                    <div className="flex items-baseline gap-3 mt-4 mb-6">
                      <span
                        className="text-4xl font-light"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
                      >
                        {priceTTC} €
                      </span>
                      <span className="text-sm" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                        TTC · {priceHTVA} € HTVA
                      </span>
                    </div>
                  )}

                  {/* Ce qui est inclus */}
                  <div className="flex flex-col gap-2.5 mb-7">
                    {[
                      'Toutes les vidéos de la formation',
                      'Accès immédiat après paiement',
                      'Accès à vie, regardez à votre rythme',
                      'Support par email si besoin',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 size={15} style={{ color: 'var(--green-mid)', flexShrink: 0 }} />
                        <span className="text-sm" style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bouton d'achat */}
                  {formation && !alreadyPurchased && (
                    <BuyButton formationId={formation.id} />
                  )}

                  {alreadyPurchased && formation && (
                    <a
                      href={`/formations/${formation.id}/videos`}
                      className="btn-gold inline-flex items-center justify-center gap-2 w-full text-center"
                    >
                      <Video size={15} />
                      Accéder à mes vidéos
                    </a>
                  )}

                  {!formation && (
                    <p
                      className="text-sm text-center py-3"
                      style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
                    >
                      Formation bientôt disponible
                    </p>
                  )}

                  {/* Garantie */}
                  <div className="flex items-center justify-center gap-1.5 mt-5 pt-5" style={{ borderTop: '1px solid rgba(26,60,46,0.07)' }}>
                    <ShieldCheck size={13} style={{ color: 'var(--gray-warm)' }} />
                    <span className="text-xs" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                      Paiement sécurisé · Facture TVA incluse
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ce que vous apprendrez */}
      <section className="pt-32 lg:pt-40 pb-24 lg:pb-32" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Programme */}
            <div>
              <p className="section-label mb-4">Programme</p>
              <div className="rule-accent mb-6" />
              <h2
                className="text-4xl font-light mb-10 leading-tight"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
              >
                Ce que vous allez apprendre
              </h2>
              <div className="flex flex-col gap-5">
                {[
                  { n: '01', titre: 'Les bases du calcul PEB', desc: 'Comprendre comment le score est calculé et les facteurs qui l\'influencent réellement.' },
                  { n: '02', titre: 'Identifier les déperditions', desc: 'Repérer les postes de déperdition énergétique dans votre logement et les classer par impact.' },
                  { n: '03', titre: 'Hiérarchiser les travaux', desc: 'Savoir dans quel ordre rénover pour maximiser l\'amélioration du score au meilleur coût.' },
                  { n: '04', titre: 'Lire votre certificat PEB', desc: 'Déchiffrer les informations de votre certificat actuel et en extraire ce qui compte.' },
                  { n: '05', titre: 'Aides et primes wallonnes', desc: 'Tour d\'horizon des primes disponibles en Région wallonne et comment y accéder.' },
                  { n: '06', titre: 'Erreurs fréquentes', desc: 'Les pièges à éviter lors d\'une rénovation énergétique pour ne pas perdre de points PEB.' },
                ].map(({ n, titre, desc }) => (
                  <div key={n} className="flex gap-5">
                    <span
                      className="text-xs font-semibold pt-0.5 shrink-0"
                      style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', minWidth: '2rem' }}
                    >
                      {n}
                    </span>
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-body)' }}>
                        {titre}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pour qui + formateur */}
            <div className="flex flex-col gap-8">

              {/* Pour qui */}
              <div
                className="rounded-sm p-7"
                style={{ background: '#fff', border: '1px solid rgba(26,60,46,0.07)' }}
              >
                <h3 className="text-xl font-semibold mb-5" style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}>
                  Pour qui ?
                </h3>
                <div className="flex flex-col gap-4">
                  {[
                    { who: 'Propriétaires', why: 'Vous voulez améliorer le score PEB avant une vente ou une location.' },
                    { who: 'Acquéreurs', why: 'Vous venez d\'acheter un bien énergivore et devez prioriser vos travaux.' },
                    { who: 'Investisseurs', why: 'Vous gérez plusieurs biens et optimisez leur valeur locative.' },
                    { who: 'Professionnels', why: 'Agents immobiliers, notaires ou entrepreneurs souhaitant mieux conseiller.' },
                  ].map(({ who, why }, i, arr) => (
                    <div
                      key={who}
                      className="flex gap-4 pb-4"
                      style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(26,60,46,0.06)' : 'none' }}
                    >
                      <div
                        className="w-7 h-7 rounded-sm flex items-center justify-center shrink-0 text-xs font-bold"
                        style={{ background: 'var(--green-pale)', color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-body)' }}>{who}</p>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>{why}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formateur */}
              <div
                className="rounded-sm p-7"
                style={{ background: 'var(--green-deep)', color: 'var(--cream)' }}
              >
                <p className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)' }}>
                  Votre formateur
                </p>
                <p className="text-xl font-light mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  Thibault De Herdt
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(248,244,238,0.65)', fontFamily: 'var(--font-body)' }}>
                  Certificateur PEB agréé en Région wallonne, Thibault accompagne les propriétaires depuis plusieurs années dans l'optimisation de leurs biens. Il partage dans cette formation les clés qu'il utilise au quotidien sur le terrain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden noise-overlay"
        style={{ background: 'var(--green-deep)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(82,183,136,0.1) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
          <p className="section-label mb-4" style={{ color: 'var(--gold-light)' }}>Prêt à démarrer ?</p>
          <h2
            className="text-4xl font-light mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Accédez à la formation<br />
            <em style={{ color: 'var(--gold-light)' }}>dès aujourd'hui</em>
          </h2>
          {priceTTC && (
            <p className="text-lg mb-10" style={{ color: 'rgba(248,244,238,0.6)', fontFamily: 'var(--font-body)' }}>
              {priceTTC} € TTC · Accès à vie · Vidéos en ligne
            </p>
          )}

          {formation && !alreadyPurchased && (
            <div className="max-w-xs mx-auto">
              <BuyButton formationId={formation.id} />
            </div>
          )}

          {alreadyPurchased && formation && (
            <a
              href={`/formations/${formation.id}/videos`}
              className="btn-gold inline-flex items-center gap-2"
            >
              <Video size={15} />
              Accéder à mes vidéos
            </a>
          )}
        </div>
      </section>
    </>
  )
}
