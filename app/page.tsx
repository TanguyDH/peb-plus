"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, ChevronDown, Leaf, Shield, TrendingUp, BookOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const PILLARS = [
  {
    icon: Shield,
    title: "Fiabilité certifiée",
    body: "Notre méthode rigoureuse garantit un certificat conforme à la réglementation wallonne et reconnu par toutes les banques et notaires.",
  },
  {
    icon: Leaf,
    title: "Approche optimisée",
    body: "Nous ne nous limitons pas au minimum requis. Chaque visite est approfondie pour valoriser au mieux les atouts de votre bien.",
  },
  {
    icon: TrendingUp,
    title: "Impact sur la valeur",
    body: "Un meilleur score PEB augmente directement la valeur de marché de votre propriété et réduit vos charges énergétiques.",
  },
];

const STEPS = [
  { num: "01", title: "Demande de devis", body: "Complétez notre formulaire en ligne. Vous recevez une offre transparente sous 24h." },
  { num: "02", title: "Visite sur place", body: "Notre expert certifié visite votre bien et collecte toutes les données nécessaires." },
  { num: "03", title: "Analyse & rapport", body: "Nous analysons les données et produisons votre certificat PEB officiel." },
  { num: "04", title: "Remise du certificat", body: "Vous recevez votre certificat numérique et nos recommandations personnalisées." },
];

const TESTIMONIALS = [
  {
    name: "Sophie L.",
    location: "Liège",
    rating: 5,
    text: "Thibault est venu chez nous avec beaucoup de sérieux. Il a pris le temps d'examiner chaque détail. Notre bien est passé de E à B grâce à ses conseils avant la vente !",
  },
  {
    name: "Marc & Julie D.",
    location: "Namur",
    rating: 5,
    text: "Service impeccable, ponctuel et très professionnel. Le rapport était clair et bien détaillé. Je recommande vivement PEB+ pour tout projet immobilier en Belgique.",
  },
  {
    name: "Pierre V.",
    location: "Charleroi",
    rating: 5,
    text: "Grâce à l'optimisation PEB avant travaux, j'ai pu hiérarchiser mes investissements. Résultat : un meilleur score PEB avec un budget maîtrisé.",
  },
];

export default function HomePage() {
  const pillarsSection = useInView();
  const stepsSection = useInView();
  const testimonialsSection = useInView();
  const formationSection = useInView();
  const ctaSection = useInView();

  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        {/* Gradient mesh */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 70% at 60% 40%, rgba(82,183,136,0.18) 0%, transparent 65%), radial-gradient(ellipse 50% 60% at 10% 80%, rgba(201,151,42,0.12) 0%, transparent 60%)",
          }}
        />

        {/* Decorative arc */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none hidden lg:block"
          style={{
            background: "radial-gradient(ellipse 100% 100% at 100% 50%, rgba(82,183,136,0.06) 0%, transparent 70%)",
            borderLeft: "1px solid rgba(248,244,238,0.04)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="max-w-3xl">
            <div className="section-label mb-6 fade-in-up opacity-0" style={{ color: "var(--gold-light)", animationFillMode: "forwards" }}>
              Certificateur agréé en Belgique
            </div>

            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] mb-8 fade-in-up opacity-0 delay-100"
              style={{ color: "var(--cream)", fontFamily: "var(--font-display)", animationFillMode: "forwards" }}
            >
              Votre certificat PEB,{" "}
              <em style={{ color: "var(--gold-light)", fontStyle: "italic" }}>optimisé</em>{" "}
              à sa juste valeur.
            </h1>

            <p
              className="text-lg leading-relaxed max-w-xl mb-12 fade-in-up opacity-0 delay-200"
              style={{ color: "rgba(248,244,238,0.75)", fontFamily: "var(--font-body)", fontWeight: 300, animationFillMode: "forwards" }}
            >
              PEB+ va au-delà du simple certificat réglementaire. Nous investiguons chaque détail de votre bien pour vous offrir le score le plus juste et vous aider à valoriser votre patrimoine immobilier.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 fade-in-up opacity-0 delay-300" style={{ animationFillMode: "forwards" }}>
              <Link href="/rendez-vous" className="btn-gold text-center">
                Prendre rendez-vous
              </Link>
              <Link
                href="/certificat-peb"
                className="flex items-center gap-2 text-sm font-medium group"
                style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}
              >
                En savoir plus
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-16 flex flex-wrap items-center gap-8 fade-in-up opacity-0 delay-400" style={{ animationFillMode: "forwards" }}>
              {["Agréé RW", "+200 certifs réalisés", "Réponse en 24h"].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle2 size={15} style={{ color: "var(--green-light)" }} />
                  <span className="text-sm opacity-70" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>Découvrir</span>
          <ChevronDown size={16} color="var(--cream)" className="animate-bounce" />
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div ref={pillarsSection.ref} className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="card-hover p-8 rounded-sm relative overflow-hidden"
                  style={{
                    background: "var(--white)",
                    border: "1px solid rgba(26,60,46,0.07)",
                    opacity: pillarsSection.inView ? 1 : 0,
                    transform: pillarsSection.inView ? "translateY(0)" : "translateY(28px)",
                    transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center mb-6"
                    style={{ background: "var(--green-pale)" }}
                  >
                    <Icon size={22} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: "var(--font-display)" }}>
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                    {pillar.body}
                  </p>
                  {/* Corner accent */}
                  <div
                    className="absolute bottom-0 right-0 w-16 h-16 opacity-[0.04]"
                    style={{ background: "var(--green-deep)", borderRadius: "100% 0 0 0" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ABOUT THIBAULT ── */}
      <section className="py-24 lg:py-36 overflow-hidden" style={{ background: "var(--cream-dark)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <div>
              <div className="section-label mb-4">Notre expertise</div>
              <div className="rule-accent mb-6" />
              <h2
                className="text-4xl lg:text-5xl font-light mb-8 leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Un certificateur qui comprend{" "}
                <em style={{ color: "var(--green-mid)" }}>votre réalité</em>
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Thibault De Herdt a fondé PEB+ après avoir lui-même rénové sa maison. Il a vécu de l'intérieur les défis de l'évaluation énergétique : certificateurs pressés, rapports trop vagues, simulations inexistantes avant travaux.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Sa conviction : un bon certificat PEB doit être un outil de valorisation, pas une simple formalité administrative. Il prend le temps que d'autres ne prennent pas — pour un résultat qui fait vraiment la différence.
              </p>
              <Link href="/rendez-vous" className="btn-primary">
                <span>Demander un devis</span>
              </Link>
            </div>

            {/* Right: visual */}
            <div className="relative">
              <div
                className="aspect-[4/5] rounded-sm relative overflow-hidden"
                style={{ background: "var(--green-pale)", border: "1px solid rgba(26,60,46,0.08)" }}
              >
                {/* Placeholder portrait */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-40">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="30" r="20" fill="var(--green-mid)" />
                    <path d="M10 75 C10 55 70 55 70 75" fill="var(--green-mid)" />
                  </svg>
                  <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-body)", color: "var(--green-mid)" }}>
                    Thibault De Herdt
                  </span>
                </div>
                {/* Decorative label */}
                <div
                  className="absolute bottom-6 left-6 right-6 p-5 rounded-sm"
                  style={{ background: "rgba(26,60,46,0.88)", backdropFilter: "blur(8px)" }}
                >
                  <p className="text-sm italic leading-relaxed" style={{ color: "rgba(248,244,238,0.85)", fontFamily: "var(--font-display)" }}>
                    &ldquo;Chaque bien mérite une évaluation honnête et approfondie. C&apos;est ce que je m&apos;engage à offrir.&rdquo;
                  </p>
                  <p className="text-xs mt-3 opacity-60" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
                    — Thibault De Herdt, fondateur
                  </p>
                </div>
              </div>
              {/* Offset accent box */}
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-sm -z-10"
                style={{ background: "var(--gold)", opacity: 0.15 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 lg:py-36" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mb-4">Le processus</div>
            <h2 className="text-4xl lg:text-5xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Simple, rapide,{" "}
              <em style={{ color: "var(--green-mid)" }}>efficace</em>
            </h2>
          </div>

          <div ref={stepsSection.ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                className="relative"
                style={{
                  opacity: stepsSection.inView ? 1 : 0,
                  transform: stepsSection.inView ? "translateY(0)" : "translateY(28px)",
                  transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
                }}
              >
                <div
                  className="text-6xl font-light mb-4 leading-none select-none"
                  style={{ fontFamily: "var(--font-display)", color: "rgba(26,60,46,0.08)" }}
                >
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: "var(--font-display)" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                  {step.body}
                </p>
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div
                    className="absolute top-8 right-0 w-8 h-px hidden lg:block"
                    style={{ background: "rgba(26,60,46,0.12)", transform: "translateX(50%)" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMATION TEASER ── */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 80% at 80% 50%, rgba(82,183,136,0.12) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div ref={formationSection.ref} className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Icon side */}
            <div
              className="hidden lg:flex items-center justify-center"
              style={{
                opacity: formationSection.inView ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            >
              <div
                className="w-64 h-64 rounded-full flex items-center justify-center relative"
                style={{ background: "rgba(82,183,136,0.08)", border: "1px solid rgba(82,183,136,0.2)" }}
              >
                <BookOpen size={80} style={{ color: "var(--gold-light)", opacity: 0.8 }} />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, transparent 0%, rgba(201,151,42,0.15) 30%, transparent 60%)",
                    animation: "spin 12s linear infinite",
                  }}
                />
              </div>
            </div>

            {/* Text side */}
            <div
              style={{
                opacity: formationSection.inView ? 1 : 0,
                transform: formationSection.inView ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
              }}
            >
              <div className="section-label mb-4" style={{ color: "var(--gold-light)" }}>
                Nouveau
              </div>
              <div className="rule-accent mb-6" />
              <h2
                className="text-4xl lg:text-5xl font-light mb-6 leading-tight"
                style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
              >
                Formation :{" "}
                <em style={{ color: "var(--gold-light)" }}>Optimisez votre PEB</em>
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}
              >
                Vous souhaitez comprendre les leviers pour améliorer le score énergétique de votre bien ? Notre formation pratique vous guide pas à pas dans les actions les plus efficaces, avant ou après travaux.
              </p>
              <Link
                href="/formation"
                className="flex items-center gap-3 group text-sm font-medium"
                style={{ color: "var(--gold-light)", fontFamily: "var(--font-body)" }}
              >
                Découvrir la formation
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 lg:py-36" style={{ background: "var(--cream-dark)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mb-4">Témoignages</div>
            <h2 className="text-4xl lg:text-5xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Ils nous font{" "}
              <em style={{ color: "var(--green-mid)" }}>confiance</em>
            </h2>
          </div>

          <div ref={testimonialsSection.ref} className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="p-8 rounded-sm card-hover"
                style={{
                  background: "var(--white)",
                  border: "1px solid rgba(26,60,46,0.07)",
                  opacity: testimonialsSection.inView ? 1 : 0,
                  transform: testimonialsSection.inView ? "translateY(0)" : "translateY(28px)",
                  transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
                }}
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} fill="var(--gold)" color="var(--gold)" />
                  ))}
                </div>
                <blockquote
                  className="text-base leading-relaxed mb-6 italic"
                  style={{ fontFamily: "var(--font-display)", color: "var(--charcoal-mid)" }}
                >
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
                    style={{ background: "var(--green-pale)", color: "var(--green-deep)", fontFamily: "var(--font-body)" }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal)" }}>
                      {t.name}
                    </p>
                    <p className="text-xs" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-24 lg:py-32 mesh-green relative overflow-hidden" ref={ctaSection.ref}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div
            style={{
              opacity: ctaSection.inView ? 1 : 0,
              transform: ctaSection.inView ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <div className="section-label mb-6">Prêt à commencer ?</div>
            <h2 className="text-4xl lg:text-5xl font-light mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Obtenez votre certificat PEB{" "}
              <em style={{ color: "var(--green-mid)" }}>dès aujourd&apos;hui</em>
            </h2>
            <p className="text-base leading-relaxed mb-10 opacity-70" style={{ fontFamily: "var(--font-body)" }}>
              Répondez-nous en ligne et recevez votre offre personnalisée en moins de 24 heures. Sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rendez-vous" className="btn-primary">
                <span>Prendre rendez-vous</span>
              </Link>
              <Link href="/certificat-peb" className="btn-outline">
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
