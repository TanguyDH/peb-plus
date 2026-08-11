import { CheckCircle2, XCircle, ArrowRight, Clock, FileText, Lightbulb, ShieldCheck, Star, TrendingUp, Users, Award } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pourquoi choisir PEB+ ? Comparaison certificateurs PEB Wallonie',
  description:
    'PEB+ vs les autres certificateurs en Région wallonne : visite approfondie, rapport détaillé, conseils travaux et primes. Découvrez pourquoi l\'approche PEB+ fait la différence.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pebplus.be/pourquoi-peb-plus' },
  openGraph: {
    title: 'PEB+ vs les autres certificateurs PEB en Wallonie',
    description: 'Un certificat PEB n\'est pas qu\'un document administratif. Découvrez comment PEB+ va plus loin pour vous.',
    type: 'website',
  },
}

const TABLE_ROWS = [
  { critere: 'Durée de la visite', others: '20 – 30 min', pebplus: '1h30 minimum', pebplusOk: true },
  { critere: 'Rapport de certification', others: 'Standard réglementaire', pebplus: 'Détaillé + recommandations', pebplusOk: true },
  { critere: 'Conseils travaux personnalisés', others: false, pebplus: true, pebplusOk: true },
  { critere: 'Priorisation des travaux par impact', others: false, pebplus: true, pebplusOk: true },
  { critere: 'Identification des primes wallonnes', others: false, pebplus: true, pebplusOk: true },
  { critere: 'Formation en ligne incluse', others: false, pebplus: true, pebplusOk: true },
  { critere: 'Suivi post-certification', others: false, pebplus: true, pebplusOk: true },
  { critere: 'Agrément SPW Région wallonne', others: true, pebplus: true, pebplusOk: true },
  { critere: 'Facture TVA conforme', others: true, pebplus: true, pebplusOk: true },
]

const ADVANTAGES = [
  {
    icon: Clock,
    title: 'Une visite qui prend le temps qu\'il faut',
    body: 'Là où la majorité des certificateurs expédient la visite en 20 minutes, Thibault consacre au minimum 1h30 à votre bien. Chaque élément est mesuré, chaque paroi analysée. Un certificat fiable se gagne sur le terrain.',
  },
  {
    icon: FileText,
    title: 'Un rapport qui vous parle vraiment',
    body: 'Au-delà de la lettre réglementaire, vous recevez un rapport lisible avec les postes de déperdition identifiés et un ordre de priorité clair pour vos travaux. Plus besoin de déchiffrer un document technique.',
  },
  {
    icon: Lightbulb,
    title: 'Des conseils avant de dépenser',
    body: 'Rénover dans le mauvais ordre peut vous faire perdre des dizaines de milliers d\'euros de valeur de score. PEB+ vous guide : quoi faire en premier, quoi éviter, et comment maximiser l\'impact de chaque euro investi.',
  },
  {
    icon: TrendingUp,
    title: 'Primes wallonnes : ne ratez plus rien',
    body: 'La Région wallonne propose de nombreuses aides à la rénovation énergétique. PEB+ identifie celles auxquelles vous avez droit et vous explique comment les cumuler pour réduire significativement le coût réel de vos travaux.',
  },
  {
    icon: Award,
    title: 'Expert agréé, responsable et joignable',
    body: 'Thibault De Herdt est certificateur PEB agréé par le SPW. Il signe chaque rapport sous sa propre responsabilité et reste disponible après la remise du certificat pour répondre à vos questions.',
  },
  {
    icon: Users,
    title: 'Formation incluse pour comprendre votre PEB',
    body: 'Chaque client PEB+ accède à une formation en ligne pour comprendre son certificat, lire son score et savoir comment l\'améliorer. Parce qu\'un certificat incompris n\'aide personne.',
  },
]

export default function PourquoiPebPlusPage() {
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
              'radial-gradient(ellipse 55% 70% at 80% 30%, rgba(201,151,42,0.13) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 20% 70%, rgba(82,183,136,0.08) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <p className="section-label mb-5" style={{ color: 'var(--gold-light)' }}>
            Comparaison certificateurs PEB · Wallonie
          </p>
          <h1
            className="text-4xl lg:text-6xl font-light leading-tight mb-7"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Tous les certificats PEB{' '}
            <em style={{ color: 'var(--gold-light)' }}>ne se valent pas</em>
          </h1>
          <p
            className="text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
            style={{ color: 'rgba(248,244,238,0.68)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            En Belgique, n'importe quel certificateur agréé peut signer un PEB en 20 minutes.
            PEB+ a fait un autre choix : prendre le temps, aller en profondeur, et vous rendre
            réellement service — pas juste remplir une obligation légale.
          </p>
          <Link href="/rendez-vous" className="btn-gold inline-flex items-center gap-2">
            Demander un devis gratuit
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Intro problème */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <p className="section-label mb-4">Le problème du marché</p>
          <div className="rule-accent mx-auto mb-8" />
          <h2
            className="text-3xl lg:text-4xl font-light mb-7 leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
          >
            La certification PEB est devenue une course à la vitesse
          </h2>
          <p
            className="text-base lg:text-lg leading-relaxed mb-6"
            style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
          >
            Depuis que le PEB est obligatoire pour toute vente ou mise en location,
            une partie du marché s'est organisée autour d'une logique de volume :
            visites express, rapports génériques, aucun conseil. Le certificat est
            légalement valide — mais il ne vous apprend rien et ne vous aide pas à progresser.
          </p>
          <p
            className="text-base lg:text-lg leading-relaxed"
            style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
          >
            Pour un propriétaire qui veut <strong style={{ color: 'var(--green-mid)' }}>comprendre son bien</strong>,
            <strong style={{ color: 'var(--green-mid)' }}> valoriser son patrimoine</strong> ou
            <strong style={{ color: 'var(--green-mid)' }}> prioriser ses travaux</strong>,
            ce type de certificat ne vaut pas grand-chose. PEB+ existe pour combler ce vide.
          </p>
        </div>
      </section>

      {/* Tableau de comparaison */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--cream-dark)' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Comparaison</p>
            <div className="rule-accent mx-auto mb-8" />
            <h2
              className="text-3xl lg:text-4xl font-light leading-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              PEB+ face aux certificateurs traditionnels
            </h2>
          </div>

          <div
            className="rounded-sm overflow-hidden"
            style={{ border: '1px solid rgba(26,60,46,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.07)' }}
          >
            {/* En-tête */}
            <div
              className="grid grid-cols-3 text-center"
              style={{ background: 'var(--green-deep)' }}
            >
              <div className="px-4 py-5 text-left">
                <span
                  className="text-sm font-semibold uppercase tracking-wider"
                  style={{ color: 'rgba(248,244,238,0.45)', fontFamily: 'var(--font-body)' }}
                >
                  Critère
                </span>
              </div>
              <div className="px-4 py-5 border-l border-white/10">
                <span
                  className="text-sm font-semibold"
                  style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-body)' }}
                >
                  Certificateur standard
                </span>
              </div>
              <div className="px-4 py-5 border-l border-white/10" style={{ background: 'rgba(201,151,42,0.12)' }}>
                <span
                  className="text-sm font-bold"
                  style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)' }}
                >
                  PEB+
                </span>
              </div>
            </div>

            {/* Lignes */}
            {TABLE_ROWS.map((row, i) => (
              <div
                key={row.critere}
                className="grid grid-cols-3"
                style={{
                  background: i % 2 === 0 ? '#fff' : 'rgba(248,244,238,0.6)',
                  borderTop: '1px solid rgba(26,60,46,0.06)',
                }}
              >
                <div className="px-5 py-4 flex items-center">
                  <span
                    className="text-sm"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-body)', fontWeight: 500 }}
                  >
                    {row.critere}
                  </span>
                </div>
                <div className="px-5 py-4 flex items-center justify-center border-l border-black/5">
                  {typeof row.others === 'boolean' ? (
                    row.others
                      ? <CheckCircle2 size={18} style={{ color: 'var(--green-mid)' }} />
                      : <XCircle size={18} style={{ color: '#d1645a' }} />
                  ) : (
                    <span className="text-sm text-center" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                      {row.others}
                    </span>
                  )}
                </div>
                <div
                  className="px-5 py-4 flex items-center justify-center border-l border-black/5"
                  style={{ background: 'rgba(201,151,42,0.06)' }}
                >
                  {typeof row.pebplus === 'boolean' ? (
                    row.pebplus
                      ? <CheckCircle2 size={18} style={{ color: 'var(--gold)' }} />
                      : <XCircle size={18} style={{ color: '#d1645a' }} />
                  ) : (
                    <span
                      className="text-sm font-medium text-center"
                      style={{ color: 'var(--green-deep)', fontFamily: 'var(--font-body)' }}
                    >
                      {row.pebplus}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les avantages en détail */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--cream)' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Ce qui fait la différence</p>
            <div className="rule-accent mx-auto mb-8" />
            <h2
              className="text-3xl lg:text-4xl font-light leading-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              L'approche PEB+ en détail
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ADVANTAGES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-sm p-7 card-hover"
                style={{ background: '#fff', border: '1px solid rgba(26,60,46,0.07)' }}
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center mb-5"
                  style={{ background: 'var(--green-pale)' }}
                >
                  <Icon size={18} style={{ color: 'var(--green-mid)' }} />
                </div>
                <h3
                  className="text-lg font-semibold mb-3 leading-snug"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
                >
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Citation / angle émotionnel */}
      <section
        className="py-20 lg:py-28 noise-overlay"
        style={{ background: 'var(--green-deep)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(201,151,42,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <div
            className="text-5xl mb-6 font-light leading-none"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--gold)' }}
          >
            "
          </div>
          <blockquote
            className="text-2xl lg:text-3xl font-light leading-relaxed mb-8"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Un mauvais diagnostic énergétique peut vous coûter des milliers d'euros en travaux
            inutiles ou mal ordonnés. Un bon certificat, c'est un investissement, pas une dépense.
          </blockquote>
          <p
            className="text-sm"
            style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.05em' }}
          >
            Thibault De Herdt — Certificateur PEB agréé, Région wallonne
          </p>
        </div>
      </section>

      {/* FAQ SEO */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--cream-dark)' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Questions fréquentes</p>
            <div className="rule-accent mx-auto mb-8" />
            <h2
              className="text-3xl font-light leading-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}
            >
              Ce que vous nous demandez souvent
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {[
              {
                q: 'Tous les certificateurs PEB sont-ils agréés de la même façon ?',
                a: 'Oui, tout certificateur doit être agréé par le SPW (Service Public de Wallonie). Mais l\'agrément garantit uniquement la compétence réglementaire — il ne dit rien sur la qualité de la visite, la profondeur du rapport ou les conseils fournis. C\'est là que les approches divergent.',
              },
              {
                q: 'Un certificat PEB express est-il légalement valide ?',
                a: 'Oui. Un certificat réalisé en 20 minutes est légalement identique à un certificat issu d\'une visite de 2 heures. La différence est dans l\'utilité réelle pour le propriétaire : comprendre son bien, savoir quoi améliorer et comment accéder aux primes.',
              },
              {
                q: 'Quel est le délai de remise du certificat avec PEB+ ?',
                a: 'Le certificat est transmis dans les 5 jours ouvrables suivant la visite, accompagné d\'un rapport détaillé. En cas d\'urgence (vente imminente, délai notarié), contactez-nous pour examiner les possibilités.',
              },
              {
                q: 'PEB+ intervient-il sur toute la Région wallonne ?',
                a: 'Oui, PEB+ est agréé pour l\'ensemble de la Région wallonne. Contactez-nous pour vérifier la disponibilité sur votre commune et obtenir un devis adapté à votre bien.',
              },
              {
                q: 'Le prix de PEB+ est-il plus élevé qu\'ailleurs ?',
                a: 'Nos tarifs sont alignés sur les prix du marché wallon (€200–€400 selon la taille du bien). La différence n\'est pas dans le prix — elle est dans ce que vous recevez en retour : un rapport utile, des conseils personnalisés et un accès à notre formation en ligne.',
              },
            ].map(({ q, a }, i, arr) => (
              <div
                key={q}
                className="rounded-sm p-7"
                style={{
                  background: '#fff',
                  border: '1px solid rgba(26,60,46,0.07)',
                }}
              >
                <h3
                  className="text-base font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--green-deep)' }}
                >
                  {q}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--charcoal-mid)', fontFamily: 'var(--font-body)' }}
                >
                  {a}
                </p>
              </div>
            ))}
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
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(82,183,136,0.09) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="var(--gold)" style={{ color: 'var(--gold)' }} />
            ))}
          </div>
          <p className="section-label mb-4" style={{ color: 'var(--gold-light)' }}>Prenez rendez-vous</p>
          <h2
            className="text-4xl font-light mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
          >
            Un certificat PEB qui vous sert vraiment
          </h2>
          <p
            className="text-base mb-10 leading-relaxed"
            style={{ color: 'rgba(248,244,238,0.6)', fontFamily: 'var(--font-body)' }}
          >
            Devis gratuit · Réponse sous 24h · Intervention sur toute la Région wallonne
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rendez-vous" className="btn-gold inline-flex items-center justify-center gap-2">
              Demander un devis gratuit
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/certificat-peb"
              className="inline-flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-widest px-8 py-3.5 rounded-sm transition-all duration-300"
              style={{
                border: '1.5px solid rgba(248,244,238,0.4)',
                color: 'rgba(248,244,238,0.75)',
                fontFamily: 'var(--font-body)',
              }}
            >
              En savoir plus sur le certificat PEB
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
