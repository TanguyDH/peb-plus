import Link from "next/link";
import { ArrowRight, Lightbulb, Calculator, BarChart3, Wrench } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Optimisation PEB avant travaux | PEB+",
  description: "Avant de rénover, consultez PEB+. Nous simulons l'impact de chaque travaux sur votre score PEB pour maximiser votre investissement.",
};

const ACTIONS = [
  { label: "Isolation de la toiture", gain: "+2 niveaux", cost: "€€", priority: "Haute" },
  { label: "Remplacement des fenêtres", gain: "+1 niveau", cost: "€€€", priority: "Moyenne" },
  { label: "Isolation des murs", gain: "+1-2 niveaux", cost: "€€€", priority: "Haute" },
  { label: "Pompe à chaleur", gain: "+2-3 niveaux", cost: "€€€€", priority: "Haute" },
  { label: "Chaudière à condensation", gain: "+1 niveau", cost: "€€", priority: "Moyenne" },
  { label: "Panneaux solaires", gain: "+0-1 niveau", cost: "€€€", priority: "Faible" },
];

export default function OptimisationPEBPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 30% 60%, rgba(82,183,136,0.15) 0%, transparent 65%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="section-label mb-4" style={{ color: "var(--gold-light)" }}>Services</div>
          <h1
            className="text-5xl lg:text-6xl font-light leading-tight mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Optimisation PEB{" "}
            <em style={{ color: "var(--gold-light)" }}>avant travaux</em>
          </h1>
          <p
            className="text-lg leading-relaxed max-w-xl mb-10"
            style={{ color: "rgba(248,244,238,0.75)", fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Avant d&apos;investir dans des travaux de rénovation, connaissez leur impact réel sur votre score PEB. Nous simulons les différents scénarios pour vous aider à choisir les investissements les plus rentables.
          </p>
          <Link href="/rendez-vous" className="btn-gold">
            Demander une consultation
          </Link>
        </div>
      </section>

      {/* Why optimize before works */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-label mb-4">Pourquoi anticiper ?</div>
              <div className="rule-accent mb-6" />
              <h2 className="text-4xl font-light mb-8 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                Planifiez vos travaux avec{" "}
                <em style={{ color: "var(--green-mid)" }}>intelligence</em>
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Beaucoup de propriétaires font des travaux coûteux sans savoir à l&apos;avance quel sera leur impact sur le score PEB. Résultat : des investissements parfois mal ciblés qui n&apos;atteignent pas le niveau espéré.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Grâce à notre service d&apos;optimisation PEB avant travaux, vous connaissez <strong>avant de dépenser un euro</strong> quels chantiers auront le plus d&apos;impact sur votre score. Vous pouvez ainsi prioriser et maximiser votre retour sur investissement.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Simulation des différents scénarios de travaux",
                  "Hiérarchisation des priorités selon votre budget",
                  "Estimation des niveaux PEB atteignables",
                  "Conseils personnalisés par un expert certifié",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "var(--green-pale)" }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: "var(--green-mid)" }} />
                    </div>
                    <p className="text-sm" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal-mid)" }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual score simulation */}
            <div
              className="p-8 rounded-sm"
              style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
            >
              <h3 className="text-sm font-semibold mb-6 uppercase tracking-widest" style={{ color: "var(--gold)", fontFamily: "var(--font-body)" }}>
                Exemple de simulation
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Situation actuelle", score: "E", color: "#ef4444", width: "30%" },
                  { label: "Après isolation toiture", score: "D", color: "#f97316", width: "45%" },
                  { label: "Après isolation murs", score: "C", color: "#eab308", width: "60%" },
                  { label: "Après remplacement chauffage", score: "B", color: "#84cc16", width: "78%" },
                  { label: "Objectif optimal", score: "A", color: "#22c55e", width: "92%" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs" style={{ fontFamily: "var(--font-body)", color: "var(--gray-warm)" }}>{row.label}</span>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-sm"
                        style={{ background: row.color, color: "white", fontFamily: "var(--font-body)" }}
                      >
                        {row.score}
                      </span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--green-pale)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: row.width, background: row.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs mt-6 opacity-60 italic" style={{ fontFamily: "var(--font-body)" }}>
                * Simulation indicative. Les résultats réels varient selon les caractéristiques spécifiques de chaque bien.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream-dark)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Notre approche</div>
            <h2 className="text-4xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Comment ça fonctionne ?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Lightbulb, title: "Analyse de l'existant", body: "Audit complet de votre bien : isolation, chauffage, ventilation, vitrages." },
              { icon: Calculator, title: "Simulation des scénarios", body: "Calcul de l'impact de chaque travaux envisagé sur votre score PEB futur." },
              { icon: BarChart3, title: "Rapport de priorités", body: "Un plan d'action clair avec les travaux classés par impact et coût." },
              { icon: Wrench, title: "Suivi après travaux", body: "Une fois les travaux réalisés, nous établissons votre nouveau certificat PEB." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="text-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "var(--green-pale)" }}
                  >
                    <Icon size={24} style={{ color: "var(--green-mid)" }} />
                  </div>
                  <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: "var(--font-display)" }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Priority table */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Référence</div>
            <h2 className="text-4xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Les actions les plus impactantes
            </h2>
            <p className="text-sm mt-4 opacity-60" style={{ fontFamily: "var(--font-body)" }}>
              Guide indicatif — les résultats varient selon chaque bien.
            </p>
          </div>
          <div className="rounded-sm overflow-hidden" style={{ border: "1px solid rgba(26,60,46,0.10)" }}>
            <div
              className="grid grid-cols-4 px-6 py-4 text-xs font-semibold uppercase tracking-wider"
              style={{ background: "var(--green-deep)", color: "var(--gold-light)", fontFamily: "var(--font-body)" }}
            >
              <div>Action</div>
              <div className="text-center">Gain PEB</div>
              <div className="text-center">Coût relatif</div>
              <div className="text-center">Priorité</div>
            </div>
            {ACTIONS.map((action, i) => (
              <div
                key={i}
                className="grid grid-cols-4 px-6 py-4 text-sm items-center"
                style={{
                  background: i % 2 === 0 ? "var(--white)" : "var(--cream)",
                  fontFamily: "var(--font-body)",
                  borderBottom: i < ACTIONS.length - 1 ? "1px solid rgba(26,60,46,0.05)" : "none",
                }}
              >
                <div style={{ color: "var(--charcoal)" }}>{action.label}</div>
                <div className="text-center font-semibold" style={{ color: "var(--green-mid)" }}>{action.gain}</div>
                <div className="text-center" style={{ color: "var(--gray-warm)" }}>{action.cost}</div>
                <div className="text-center">
                  <span
                    className="text-xs px-2 py-1 rounded-sm font-medium"
                    style={{
                      background: action.priority === "Haute" ? "var(--green-pale)" : action.priority === "Moyenne" ? "#FEF9C3" : "#F3F4F6",
                      color: action.priority === "Haute" ? "var(--green-deep)" : action.priority === "Moyenne" ? "#854D0E" : "var(--gray-warm)",
                    }}
                  >
                    {action.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28" style={{ background: "var(--green-deep)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-light mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}>
            Planifiez votre rénovation intelligemment
          </h2>
          <p className="text-base mb-10 opacity-70" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
            Contactez-nous avant vos travaux et maximisez votre retour sur investissement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rendez-vous" className="btn-gold">
              Prendre rendez-vous
            </Link>
            <Link
              href="/formation"
              className="flex items-center justify-center gap-2 text-sm font-medium group"
              style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}
            >
              Découvrir notre formation
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
