import Link from "next/link";
import { BookOpen, Clock, Users, Award, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation : Optimiser son PEB | PEB+",
  description: "Apprenez à optimiser la performance énergétique de votre bien avec notre formation pratique animée par un expert certifié PEB.",
};

export default function FormationPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(201,151,42,0.1) 0%, transparent 60%), radial-gradient(ellipse 70% 60% at 20% 40%, rgba(82,183,136,0.12) 0%, transparent 65%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={20} style={{ color: "var(--gold-light)" }} />
            <div className="section-label" style={{ color: "var(--gold-light)" }}>Formation</div>
          </div>
          <h1
            className="text-5xl lg:text-7xl font-light leading-tight mb-6 max-w-3xl"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Comment optimiser{" "}
            <em style={{ color: "var(--gold-light)" }}>son PEB ?</em>
          </h1>
          <p
            className="text-lg leading-relaxed max-w-xl mb-12"
            style={{ color: "rgba(248,244,238,0.75)", fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Une formation pratique animée par un expert certifié pour comprendre les leviers énergétiques de votre bien et prendre les bonnes décisions avant ou après vos travaux.
          </p>

          {/* Info chips */}
          <div className="flex flex-wrap gap-4 mb-10">
            {[
              { icon: Clock, label: "Durée : 3h" },
              { icon: Users, label: "Groupes de 6 à 12 personnes" },
              { icon: Award, label: "Animé par un certifié agréé" },
            ].map((chip) => {
              const Icon = chip.icon;
              return (
                <div
                  key={chip.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-sm text-sm"
                  style={{
                    background: "rgba(248,244,238,0.08)",
                    border: "1px solid rgba(248,244,238,0.15)",
                    color: "rgba(248,244,238,0.8)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  <Icon size={14} style={{ color: "var(--gold-light)" }} />
                  {chip.label}
                </div>
              );
            })}
          </div>

          <Link href="#inscription" className="btn-gold">
            Être informé(e) des prochaines sessions
          </Link>
        </div>
      </section>

      {/* Coming soon + description */}
      <section className="py-24 lg:py-36" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm mb-8 text-xs font-semibold uppercase tracking-widest"
                style={{ background: "var(--gold)", color: "white", fontFamily: "var(--font-body)" }}>
                Prochainement disponible
              </div>
              <div className="rule-accent mb-6" />
              <h2 className="text-4xl font-light mb-8 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                Ce que vous allez apprendre
              </h2>
              <div className="flex flex-col gap-4 mb-10">
                {[
                  "Comprendre les bases du calcul PEB et les facteurs qui influencent votre score",
                  "Identifier les postes de déperdition énergétique dans votre logement",
                  "Hiérarchiser les travaux selon leur impact réel sur le score PEB",
                  "Déchiffrer votre certificat PEB actuel et en extraire les informations utiles",
                  "Connaître les aides et primes disponibles en Région wallonne",
                  "Éviter les erreurs fréquentes lors des rénovations énergétiques",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} style={{ color: "var(--green-mid)", marginTop: 2, flexShrink: 0 }} />
                    <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal-mid)" }}>{item}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm italic" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-display)" }}>
                &ldquo;L&apos;énergie la moins chère est celle qu&apos;on ne consomme pas.&rdquo;
              </p>
            </div>

            {/* Right: info card */}
            <div>
              <div
                className="rounded-sm p-8 mb-6"
                style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
              >
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "var(--font-display)" }}>
                  Pour qui est cette formation ?
                </h3>
                <div className="flex flex-col gap-4">
                  {[
                    { label: "Propriétaires", desc: "Vous souhaitez améliorer le score PEB de votre bien avant une vente ou une location." },
                    { label: "Acquéreurs", desc: "Vous venez d'acheter un bien énergivore et voulez prioriser vos travaux." },
                    { label: "Investisseurs", desc: "Vous gérez plusieurs biens et souhaitez optimiser leur valeur locative." },
                    { label: "Professionnels", desc: "Agents immobiliers, notaires ou entrepreneurs souhaitant mieux conseiller leurs clients." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 pb-4" style={{ borderBottom: i < 3 ? "1px solid rgba(26,60,46,0.06)" : "none" }}>
                      <div
                        className="w-8 h-8 rounded-sm flex items-center justify-center shrink-0 text-xs font-bold"
                        style={{ background: "var(--green-pale)", color: "var(--green-mid)", fontFamily: "var(--font-body)" }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold mb-1" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal)" }}>{item.label}</p>
                        <p className="text-xs leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "var(--gray-warm)" }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coming soon note */}
              <div
                className="rounded-sm p-6"
                style={{ background: "var(--green-pale)", border: "1px solid rgba(82,183,136,0.2)" }}
              >
                <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)", color: "var(--green-deep)" }}>
                  <strong>Sessions bientôt disponibles.</strong> Les premières formations seront organisées prochainement. Inscrivez-vous pour être parmi les premiers informés.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section
        id="inscription"
        className="py-24 lg:py-32 relative overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(82,183,136,0.1) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <BookOpen size={40} style={{ color: "var(--gold-light)", margin: "0 auto 24px" }} />
          <h2
            className="text-4xl font-light mb-6 leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Restez informé(e)
          </h2>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}
          >
            Les sessions de formation sont en cours d&apos;organisation. Laissez-nous vos coordonnées et nous vous contacterons dès qu&apos;une date est fixée.
          </p>
          <Link href="/rendez-vous" className="btn-gold inline-flex items-center gap-2">
            <Mail size={16} />
            Me tenir informé(e)
          </Link>
          <p className="mt-6 text-xs opacity-40" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
            Pas de spam. Uniquement les informations essentielles sur les formations.
          </p>

          {/* Link to services */}
          <div className="mt-14 pt-10" style={{ borderTop: "1px solid rgba(248,244,238,0.1)" }}>
            <p className="text-sm opacity-60 mb-4" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
              En attendant, découvrez nos autres services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/certificat-peb" className="flex items-center justify-center gap-2 text-sm font-medium group" style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}>
                Certificat PEB <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <span className="opacity-20 hidden sm:block" style={{ color: "var(--cream)" }}>|</span>
              <Link href="/optimisation-peb" className="flex items-center justify-center gap-2 text-sm font-medium group" style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}>
                Optimisation PEB <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
