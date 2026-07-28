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

          {/* Maison wireframe — desktop uniquement */}
          <svg
            className="absolute hidden lg:block"
            style={{ right: '-1%', bottom: '-3%', opacity: 0.08 }}
            width="560" height="480"
            viewBox="0 0 560 480"
            fill="none"
          >
            {/* Corps */}
            <path d="M80 240 L80 440 L480 440 L480 240" stroke="white" strokeWidth="1.5" strokeDasharray="2000" strokeDashoffset="2000" style={{ animation: 'drawIn 3s ease forwards 0.8s' }} />
            {/* Toit */}
            <path d="M40 240 L280 60 L520 240" stroke="white" strokeWidth="1.5" strokeDasharray="2000" strokeDashoffset="2000" style={{ animation: 'drawIn 2.5s ease forwards 0.3s' }} />
            {/* Cheminée */}
            <path d="M390 100 L390 170 L430 170 L430 100" stroke="white" strokeWidth="1.2" strokeDasharray="500" strokeDashoffset="500" style={{ animation: 'drawIn 1.5s ease forwards 2.8s' }} />
            {/* Porte */}
            <path d="M220 340 L220 440 L310 440 L310 340 Z" stroke="white" strokeWidth="1" strokeDasharray="500" strokeDashoffset="500" style={{ animation: 'drawIn 1.5s ease forwards 1.8s' }} />
            <line x1="265" y1="340" x2="265" y2="440" stroke="white" strokeWidth="0.8" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'drawIn 0.8s ease forwards 2.4s' }} />
            <circle cx="298" cy="390" r="5" stroke="white" strokeWidth="1" strokeDasharray="40" strokeDashoffset="40" style={{ animation: 'drawIn 0.5s ease forwards 2.8s' }} />
            {/* Fenêtre gauche */}
            <rect x="100" y="270" width="90" height="70" stroke="white" strokeWidth="1" strokeDasharray="400" strokeDashoffset="400" style={{ animation: 'drawIn 1.5s ease forwards 2s' }} />
            <line x1="145" y1="270" x2="145" y2="340" stroke="white" strokeWidth="0.7" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'drawIn 0.6s ease forwards 2.6s' }} />
            <line x1="100" y1="305" x2="190" y2="305" stroke="white" strokeWidth="0.7" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'drawIn 0.6s ease forwards 2.6s' }} />
            {/* Fenêtre droite */}
            <rect x="370" y="270" width="90" height="70" stroke="white" strokeWidth="1" strokeDasharray="400" strokeDashoffset="400" style={{ animation: 'drawIn 1.5s ease forwards 2.2s' }} />
            <line x1="415" y1="270" x2="415" y2="340" stroke="white" strokeWidth="0.7" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'drawIn 0.6s ease forwards 2.8s' }} />
            <line x1="370" y1="305" x2="460" y2="305" stroke="white" strokeWidth="0.7" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'drawIn 0.6s ease forwards 2.8s' }} />
            {/* Panneaux solaires */}
            <path d="M155 155 L200 120 L245 155" stroke="rgba(201,151,42,0.8)" strokeWidth="1" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'drawIn 1s ease forwards 3.2s' }} />
            <line x1="177" y1="120" x2="177" y2="155" stroke="rgba(201,151,42,0.8)" strokeWidth="0.8" strokeDasharray="60" strokeDashoffset="60" style={{ animation: 'drawIn 0.5s ease forwards 3.6s' }} />
            <line x1="200" y1="120" x2="200" y2="155" stroke="rgba(201,151,42,0.8)" strokeWidth="0.8" strokeDasharray="60" strokeDashoffset="60" style={{ animation: 'drawIn 0.5s ease forwards 3.6s' }} />
            <line x1="223" y1="120" x2="223" y2="155" stroke="rgba(201,151,42,0.8)" strokeWidth="0.8" strokeDasharray="60" strokeDashoffset="60" style={{ animation: 'drawIn 0.5s ease forwards 3.6s' }} />
            {/* Lignes énergie */}
            <path d="M480 320 Q530 300 555 320 Q530 340 480 320Z" stroke="rgba(201,151,42,0.5)" strokeWidth="0.8" strokeDasharray="200" strokeDashoffset="200" fill="none" style={{ animation: 'drawIn 1s ease forwards 4s' }} />
            <path d="M480 360 Q540 340 560 360" stroke="rgba(201,151,42,0.3)" strokeWidth="0.8" strokeDasharray="150" strokeDashoffset="150" style={{ animation: 'drawIn 0.8s ease forwards 4.2s' }} />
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

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes drawIn { from { stroke-dashoffset: var(--dash, 2000); } to { stroke-dashoffset: 0; } }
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
