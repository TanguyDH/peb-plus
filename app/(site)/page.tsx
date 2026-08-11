"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ChevronDown, TrendingUp, BookOpen, Award, Clock, FileCheck2, Minus, Check, Plus } from "lucide-react";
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

const COMPARISON = [
  { label: "Durée de la visite", rapide: "±30 minutes", peb: "Visite approfondie" },
  { label: "Profondeur du rapport", rapide: "Standard, minimum légal", peb: "Détaillé, poste par poste" },
  { label: "Conseils d'optimisation", rapide: false, peb: true },
  { label: "Simulation avant travaux", rapide: false, peb: true },
];

const FAQS = [
  {
    q: "Le certificat PEB est-il obligatoire ?",
    a: "Oui. En Région wallonne, le certificat PEB est obligatoire depuis 2010 pour toute vente ou location d'un bien immobilier.",
  },
  {
    q: "Combien de temps un certificat PEB est-il valable ?",
    a: "Un certificat PEB est valable 10 ans, sauf travaux modifiant significativement la performance énergétique du bien.",
  },
  {
    q: "Quel est le prix d'un certificat PEB avec PEB+ ?",
    a: "Le tarif dépend de la taille et du type de bien. Complétez notre formulaire en ligne pour recevoir une offre transparente et personnalisée sous 24h, sans engagement.",
  },
  {
    q: "Qu'est-ce qui différencie PEB+ d'un certificateur classique ?",
    a: "Là où une visite standard dure environ 30 minutes, nous prenons le temps d'une évaluation approfondie et incluons des conseils d'optimisation concrets — pas seulement le score réglementaire minimum.",
  },
  {
    q: "Un meilleur score PEB a-t-il un impact sur la vente de mon bien ?",
    a: "Oui. Un score PEB plus élevé valorise votre bien sur le marché et rassure les acheteurs ou locataires sur les charges énergétiques futures.",
  },
  {
    q: "Dans quelle zone intervenez-vous ?",
    a: "Nous intervenons dans toute la Région wallonne, en tant que certificateur agréé SPW.",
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
  const faqSection = useInView();
  const ctaSection = useInView();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

        {/* ── Éléments décoratifs animés ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

          {/* Grille de points */}
          <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.045 }}>
            <defs>
              <pattern id="hero-dots" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-dots)" />
          </svg>

          {/* Éléments flottants */}
          <div className="absolute" style={{ top: '18%', left: '52%', width: 22, height: 22, border: '1.5px solid rgba(255,255,255,0.12)', borderRadius: 3, animation: 'heroFloat1 7s ease-in-out infinite' }} />
          <div className="absolute" style={{ top: '65%', left: '44%', width: 12, height: 12, border: '1px solid rgba(201,151,42,0.35)', transform: 'rotate(45deg)', animation: 'heroFloat2 9s ease-in-out infinite 1.5s' }} />
          <div className="absolute" style={{ top: '30%', left: '72%', width: 44, height: 44, border: '1px solid rgba(82,183,136,0.18)', borderRadius: '50%', animation: 'heroFloat3 11s ease-in-out infinite 0.8s' }} />
          <div className="absolute" style={{ top: '55%', left: '60%', width: 7, height: 7, background: 'rgba(201,151,42,0.45)', borderRadius: '50%', animation: 'heroPulse 4.5s ease-in-out infinite 2s' }} />
          <div className="absolute" style={{ top: '42%', left: '82%', width: 5, height: 5, background: 'rgba(82,183,136,0.55)', borderRadius: '50%', animation: 'heroPulse 5.5s ease-in-out infinite 0.3s' }} />
          <div className="absolute" style={{ top: '78%', left: '55%', width: 18, height: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 2, transform: 'rotate(20deg)', animation: 'heroFloat1 8s ease-in-out infinite 3s' }} />

          {/* Lignes pointillées */}
          <svg className="absolute" style={{ top: '22%', left: '48%', opacity: 0.08 }} width="220" height="2">
            <line x1="0" y1="1" x2="220" y2="1" stroke="white" strokeWidth="1" strokeDasharray="5 9" />
          </svg>
          <svg className="absolute" style={{ bottom: '32%', left: '40%', opacity: 0.06, transform: 'rotate(-18deg)' }} width="160" height="2">
            <line x1="0" y1="1" x2="160" y2="1" stroke="white" strokeWidth="1" strokeDasharray="4 7" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-x-12 gap-y-16 items-center">
            <div className="lg:col-span-7">
              <div className="section-label mb-6 fade-in-up opacity-0" style={{ color: "var(--gold-light)", animationFillMode: "forwards" }}>
                Certificateur agréé en Belgique
              </div>

              <h1
                className="max-w-2xl text-5xl md:text-6xl lg:text-6xl font-light leading-[1.05] mb-8 fade-in-up opacity-0 delay-100"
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
            </div>

            {/* Photo — habitation évaluée */}
            <div
              className="hidden lg:block lg:col-span-5 fade-in-up opacity-0 delay-300"
              style={{ animationFillMode: "forwards" }}
            >
              <div
                className="relative overflow-hidden rounded-sm mx-auto"
                style={{
                  aspectRatio: "4/5",
                  maxWidth: 380,
                  boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <Image
                  src="/images/hero-house.jpg"
                  alt="Habitation évaluée dans le cadre d'une certification PEB"
                  fill
                  sizes="380px"
                  className="object-cover"
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(26,60,46,0) 45%, rgba(26,60,46,0.55) 100%)" }}
                />
                <div
                  className="absolute bottom-5 left-5 right-5 flex items-center justify-between px-4 py-3 rounded-sm"
                  style={{ background: "rgba(248,244,238,0.94)", backdropFilter: "blur(6px)" }}
                >
                  <span className="text-xs font-medium" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal-mid)" }}>
                    Score PEB estimé
                  </span>
                  <span
                    className="w-8 h-8 rounded-sm flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--green-mid)", color: "var(--white)", fontFamily: "var(--font-body)" }}
                  >
                    B
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>Découvrir</span>
          <ChevronDown size={16} color="var(--cream)" className="animate-bounce" />
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="py-10" style={{ background: "var(--cream-dark)", borderBottom: "1px solid rgba(26,60,46,0.08)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {[
              { icon: FileCheck2, value: "200+", label: "Certificats réalisés" },
              { icon: Clock, value: "24h", label: "Délai de réponse moyen" },
              { icon: Award, value: "Agréé SPW", label: "Certificateur reconnu Région wallonne" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                    style={{ background: "var(--green-pale)" }}
                  >
                    <Icon size={20} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <div>
                    <div className="text-lg font-semibold leading-none mb-1" style={{ fontFamily: "var(--font-display)", color: "var(--charcoal)" }}>
                      {item.value}
                    </div>
                    <div className="text-xs" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PILLARS / DIFFÉRENCIATEURS ── */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mb-4">Pourquoi PEB+</div>
            <h2 className="text-4xl lg:text-5xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Une approche{" "}
              <em style={{ color: "var(--green-mid)" }}>différente</em>
            </h2>
          </div>

          <div ref={pillarsSection.ref}>
            {/* Comparison card */}
            <div
              className="rounded-sm p-8 lg:p-10 mb-8"
              style={{
                background: "var(--white)",
                border: "1px solid rgba(26,60,46,0.07)",
                opacity: pillarsSection.inView ? 1 : 0,
                transform: pillarsSection.inView ? "translateY(0)" : "translateY(28px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <div className="grid sm:grid-cols-2 gap-x-12">
                <div className="pb-4 sm:pb-0 sm:pr-8" style={{ borderBottom: "1px solid rgba(26,60,46,0.07)" }}>
                  <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                    Certificateur standard
                  </span>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-8 sm:border-l" style={{ borderColor: "rgba(26,60,46,0.07)" }}>
                  <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--gold)", fontFamily: "var(--font-body)" }}>
                    PEB+
                  </span>
                </div>
              </div>
              {COMPARISON.map((row) => (
                <div key={row.label} className="grid sm:grid-cols-2 gap-x-12 py-4" style={{ borderTop: "1px solid rgba(26,60,46,0.06)" }}>
                  <div className="sm:pr-8 flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-sm sm:hidden" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{row.label}</span>
                    {typeof row.rapide === "boolean" ? (
                      <Minus size={16} style={{ color: "var(--gray-warm)" }} />
                    ) : (
                      <span className="text-sm" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>{row.rapide}</span>
                    )}
                  </div>
                  <div className="sm:pl-8 flex items-center justify-between sm:justify-start gap-3">
                    <span className="text-sm hidden sm:inline" style={{ color: "var(--charcoal)", fontFamily: "var(--font-body)", fontWeight: 500 }}>{row.label}</span>
                    {typeof row.peb === "boolean" ? (
                      <Check size={16} style={{ color: "var(--green-mid)" }} />
                    ) : (
                      <span className="text-sm font-medium" style={{ color: "var(--charcoal)", fontFamily: "var(--font-body)" }}>{row.peb}</span>
                    )}
                  </div>
                </div>
              ))}
              {/* Mobile row labels */}
              <div className="sm:hidden mt-2 space-y-1">
                {COMPARISON.map((row) => (
                  <div key={row.label} className="text-xs" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{row.label}</div>
                ))}
              </div>

              {/* Note valeur */}
              <div
                className="mt-6 pt-6 flex items-start gap-3"
                style={{ borderTop: "1px solid rgba(26,60,46,0.07)" }}
              >
                <TrendingUp size={18} className="shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
                <p className="text-sm leading-relaxed" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                  Résultat : un meilleur score PEB, qui valorise votre bien sur le marché et réduit vos charges énergétiques.
                </p>
              </div>
            </div>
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

            {/* Right: vidéo YouTube */}
            <div className="relative">
              <div
                className="relative w-full overflow-hidden rounded-sm"
                style={{
                  aspectRatio: "16/9",
                  boxShadow: "0 24px 64px rgba(26,60,46,0.18)",
                  border: "1px solid rgba(26,60,46,0.08)",
                }}
              >
                <iframe
                  src="https://www.youtube.com/embed/5-hmtxx_waE"
                  title="Comment optimiser son certificat PEB — Thibault De Herdt"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  style={{ border: "none" }}
                />
              </div>
              {/* Citation sous la vidéo */}
              <div
                className="mt-4 px-5 py-4 rounded-sm"
                style={{ background: "rgba(26,60,46,0.05)", border: "1px solid rgba(26,60,46,0.07)" }}
              >
                <p className="text-sm italic leading-relaxed" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-display)" }}>
                  &ldquo;Chaque bien mérite une évaluation honnête et approfondie. C&apos;est ce que je m&apos;engage à offrir.&rdquo;
                </p>
                <p className="text-xs mt-2" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>
                  — Thibault De Herdt, fondateur
                </p>
              </div>
              {/* Offset accent box */}
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-sm -z-10"
                style={{ background: "var(--gold)", opacity: 0.12 }}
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
            {/* Photo side */}
            <div
              className="hidden lg:flex items-center justify-center relative"
              style={{
                opacity: formationSection.inView ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 300,
                  height: 300,
                  background: "conic-gradient(from 0deg, transparent 0%, rgba(201,151,42,0.15) 30%, transparent 60%)",
                  animation: "spin 12s linear infinite",
                }}
              />
              <div
                className="relative w-full overflow-hidden rounded-sm"
                style={{
                  maxWidth: 380,
                  aspectRatio: "4/3",
                  boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <Image
                  src="/images/formation-laptop.jpg"
                  alt="Formation en ligne PEB+ — apprendre à optimiser son score énergétique"
                  fill
                  sizes="380px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "rgba(26,60,46,0.28)" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(248,244,238,0.92)" }}
                  >
                    <BookOpen size={24} style={{ color: "var(--green-deep)" }} />
                  </div>
                </div>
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

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes heroFloat1 { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-18px) rotate(10deg); } }
          @keyframes heroFloat2 { 0%,100% { transform: rotate(45deg) translateY(0); } 50% { transform: rotate(58deg) translateY(-14px); } }
          @keyframes heroFloat3 { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-22px) scale(1.06); } }
          @keyframes heroPulse { 0%,100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 0.75; transform: scale(1.5); } }
        `}</style>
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

      {/* ── FAQ ── */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mb-4">Questions fréquentes</div>
            <h2 className="text-4xl lg:text-5xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Vous vous posez{" "}
              <em style={{ color: "var(--green-mid)" }}>des questions</em> ?
            </h2>
          </div>

          <div ref={faqSection.ref} className="space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="rounded-sm overflow-hidden"
                  style={{
                    background: "var(--white)",
                    border: "1px solid rgba(26,60,46,0.08)",
                    opacity: faqSection.inView ? 1 : 0,
                    transform: faqSection.inView ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal)" }}>
                      {item.q}
                    </span>
                    <Plus
                      size={18}
                      className="shrink-0 transition-transform duration-300"
                      style={{ color: "var(--gold)", transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                    />
                  </button>
                  <div
                    style={{
                      maxHeight: isOpen ? 200 : 0,
                      opacity: isOpen ? 1 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.35s ease, opacity 0.25s ease",
                    }}
                  >
                    <p
                      className="text-sm leading-relaxed px-6 pb-5"
                      style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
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
              Faites estimer votre bien{" "}
              <em style={{ color: "var(--green-mid)" }}>par un expert</em>
            </h2>
            <p className="text-base leading-relaxed mb-3 opacity-70" style={{ fontFamily: "var(--font-body)" }}>
              Complétez notre formulaire en ligne pour recevoir votre offre personnalisée.
            </p>
            <p className="text-sm mb-10 font-medium" style={{ fontFamily: "var(--font-body)", color: "var(--green-mid)" }}>
              Réponse sous 24h · Sans engagement
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rendez-vous" className="btn-primary">
                <span>Demander mon offre</span>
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
