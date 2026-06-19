import Link from "next/link";
import { CheckCircle2, ArrowRight, Clock, FileCheck, Home, Euro } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificat PEB | PEB+",
  description: "Obtenez votre certificat PEB officiel avec PEB+. Une évaluation rigoureuse, approfondie et optimisée pour valoriser votre bien immobilier en Belgique.",
};

const FAQ = [
  {
    q: "Le certificat PEB est-il obligatoire ?",
    a: "Oui, en Région wallonne, le certificat PEB est obligatoire lors de toute vente ou location d'un bien immobilier. Il doit être affiché dans toutes les annonces immobilières.",
  },
  {
    q: "Combien de temps dure la visite ?",
    a: "Contrairement à de nombreux certificateurs qui expédient la visite en 30 minutes, chez PEB+ nous prenons 1h30 à 3h selon la taille du bien. C'est ce qui garantit un certificat juste et optimisé.",
  },
  {
    q: "Quelle est la durée de validité du certificat ?",
    a: "Un certificat PEB est valide 10 ans. En cas de travaux importants, il est recommandé (et parfois obligatoire) de le renouveler pour refléter les améliorations apportées.",
  },
  {
    q: "Quel est le délai pour recevoir mon certificat ?",
    a: "Après la visite, vous recevez votre certificat dans un délai de 3 à 5 jours ouvrables. En cas d'urgence (vente imminente), nous proposons un service express.",
  },
  {
    q: "Quel est le tarif ?",
    a: "Nos tarifs sont compris entre €250 et €350 selon la taille et la complexité du bien. Contactez-nous pour un devis personnalisé et transparent.",
  },
];

export default function CertificatPEBPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 70% 40%, rgba(82,183,136,0.15) 0%, transparent 65%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="section-label mb-4" style={{ color: "var(--gold-light)" }}>Services</div>
          <h1
            className="text-5xl lg:text-6xl font-light leading-tight mb-6 max-w-2xl"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Certificat PEB :{" "}
            <em style={{ color: "var(--gold-light)" }}>rigoureux et optimisé</em>
          </h1>
          <p
            className="text-lg leading-relaxed max-w-xl mb-10"
            style={{ color: "rgba(248,244,238,0.75)", fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Le certificat PEB est bien plus qu&apos;une obligation légale — c&apos;est un outil de valorisation de votre bien. Chez PEB+, nous prenons le temps de le faire correctement.
          </p>
          <Link href="/rendez-vous" className="btn-gold">
            Demander un devis gratuit
          </Link>
        </div>
      </section>

      {/* What is PEB */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="section-label mb-4">Comprendre le PEB</div>
              <div className="rule-accent mb-6" />
              <h2 className="text-4xl font-light mb-8 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                Qu&apos;est-ce que le certificat PEB ?
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Le <strong>certificat PEB</strong> (Performance Énergétique des Bâtiments) évalue la consommation d&apos;énergie théorique de votre bien sur une échelle allant de A++ (très performant) à G (très énergivore).
              </p>
              <p className="text-base leading-relaxed mb-5" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Il est obligatoire en Région wallonne pour toute transaction immobilière (vente ou location) et doit être mentionné dans toutes les annonces publiques.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                Mais au-delà de l&apos;obligation légale, un bon certificat PEB peut significativement <strong>augmenter la valeur de votre bien</strong> aux yeux des acheteurs et des banques.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: Clock, title: "Visite approfondie", desc: "1h30 à 3h sur place selon la taille du bien" },
                { icon: FileCheck, title: "Rapport complet", desc: "Document officiel reconnu par notaires et banques" },
                { icon: Home, title: "Tout type de bien", desc: "Maison, appartement, immeuble de rapport" },
                { icon: Euro, title: "Tarif transparent", desc: "De €250 à €350, sans surprise" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-6 rounded-sm card-hover" style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}>
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-4" style={{ background: "var(--green-pale)" }}>
                      <Icon size={18} style={{ color: "var(--green-mid)" }} />
                    </div>
                    <h3 className="text-sm font-semibold mb-2" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal)" }}>{item.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Difference with PEB+ */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream-dark)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="section-label mb-4">Notre différence</div>
            <h2 className="text-4xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Pourquoi choisir <em style={{ color: "var(--green-mid)" }}>PEB+ ?</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Visite longue & rigoureuse",
                body: "Là où d'autres certifient en 30 minutes, nous prenons le temps d'explorer chaque paroi, chaque détail de votre bien. Aucun élément favorable n'est laissé de côté.",
              },
              {
                title: "Collecte de preuves complète",
                body: "Photos, factures, plans, attestations d'entrepreneurs — nous rassemblons tous les justificatifs qui permettront d'encoder le meilleur score possible.",
              },
              {
                title: "Investigation des murs & parois",
                body: "Une expertise spécifique des parois opaques (murs, sol, toit) pour détecter les isolations existantes même non documentées.",
              },
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-sm" style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}>
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 size={20} style={{ color: "var(--green-mid)", marginTop: 2, flexShrink: 0 }} />
                  <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-display)" }}>{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Questions fréquentes</div>
            <h2 className="text-4xl font-light" style={{ fontFamily: "var(--font-display)" }}>
              Tout ce que vous voulez savoir
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            {FAQ.map((item, i) => (
              <div key={i} className="p-7 rounded-sm" style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}>
                <h3 className="text-base font-semibold mb-3" style={{ fontFamily: "var(--font-display)" }}>{item.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--gray-warm)", fontFamily: "var(--font-body)" }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28" style={{ background: "var(--green-deep)" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-light mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}>
            Prêt à obtenir votre certificat ?
          </h2>
          <p className="text-base mb-10 opacity-70" style={{ color: "var(--cream)", fontFamily: "var(--font-body)" }}>
            Contactez-nous et recevez votre devis en 24h. Sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rendez-vous" className="btn-gold">
              Prendre rendez-vous
            </Link>
            <Link
              href="/optimisation-peb"
              className="flex items-center justify-center gap-2 text-sm font-medium group"
              style={{ color: "rgba(248,244,238,0.7)", fontFamily: "var(--font-body)" }}
            >
              Découvrir l&apos;optimisation PEB
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
