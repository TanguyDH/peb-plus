"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

export default function RendezVousPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    type: "maison",
    surface: "",
    service: "certificat",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production: send to API / CRM
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden noise-overlay"
        style={{ background: "var(--green-deep)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(82,183,136,0.12) 0%, transparent 65%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <div className="section-label mb-4" style={{ color: "var(--gold-light)" }}>Contact</div>
          <h1
            className="text-5xl lg:text-6xl font-light leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}
          >
            Prendre <em style={{ color: "var(--gold-light)" }}>rendez-vous</em>
          </h1>
          <p
            className="text-lg leading-relaxed max-w-lg mx-auto"
            style={{ color: "rgba(248,244,238,0.75)", fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Remplissez le formulaire ci-dessous et recevez votre offre de prix personnalisée sous 24 heures.
          </p>
        </div>
      </section>

      {/* Form + Contact */}
      <section className="py-20 lg:py-32" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  className="p-12 rounded-sm text-center"
                  style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
                >
                  <CheckCircle2 size={48} style={{ color: "var(--green-mid)", margin: "0 auto 24px" }} />
                  <h2 className="text-3xl font-light mb-4" style={{ fontFamily: "var(--font-display)" }}>
                    Demande envoyée !
                  </h2>
                  <p className="text-base leading-relaxed" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                    Merci pour votre demande. Nous vous contacterons dans les 24 heures ouvrables avec une offre personnalisée.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-sm p-8 lg:p-10"
                  style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
                >
                  <h2 className="text-2xl font-semibold mb-8" style={{ fontFamily: "var(--font-display)" }}>
                    Votre demande
                  </h2>

                  {/* Personal info */}
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Jean Dupont"
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none transition-all duration-200 focus:ring-2"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jean@exemple.be"
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none transition-all duration-200"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="telephone"
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="+32 4XX XX XX XX"
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Type de bien
                      </label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none appearance-none"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      >
                        <option value="maison">Maison unifamiliale</option>
                        <option value="appartement">Appartement</option>
                        <option value="immeuble">Immeuble de rapport</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                      Adresse du bien *
                    </label>
                    <input
                      type="text"
                      name="adresse"
                      required
                      value={form.adresse}
                      onChange={handleChange}
                      placeholder="Rue de l'exemple 1, 4000 Liège"
                      className="w-full px-4 py-3 rounded-sm text-sm outline-none"
                      style={{
                        background: "var(--cream)",
                        border: "1px solid rgba(26,60,46,0.15)",
                        fontFamily: "var(--font-body)",
                        color: "var(--charcoal)",
                      }}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Surface approximative (m²)
                      </label>
                      <input
                        type="number"
                        name="surface"
                        value={form.surface}
                        onChange={handleChange}
                        placeholder="120"
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                        Service souhaité
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-sm text-sm outline-none appearance-none"
                        style={{
                          background: "var(--cream)",
                          border: "1px solid rgba(26,60,46,0.15)",
                          fontFamily: "var(--font-body)",
                          color: "var(--charcoal)",
                        }}
                      >
                        <option value="certificat">Certificat PEB</option>
                        <option value="optimisation">Optimisation PEB avant travaux</option>
                        <option value="formation">Information formation</option>
                        <option value="autre">Autre / Question</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                      Message (optionnel)
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Informations complémentaires, date souhaitée, urgence..."
                      className="w-full px-4 py-3 rounded-sm text-sm outline-none resize-none"
                      style={{
                        background: "var(--cream)",
                        border: "1px solid rgba(26,60,46,0.15)",
                        fontFamily: "var(--font-body)",
                        color: "var(--charcoal)",
                      }}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full text-center">
                    <span>Envoyer ma demande</span>
                  </button>
                  <p className="text-xs text-center mt-4 opacity-50" style={{ fontFamily: "var(--font-body)" }}>
                    Réponse garantie sous 24 heures ouvrables. Aucun engagement.
                  </p>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-6">
              <div
                className="p-7 rounded-sm"
                style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
              >
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "var(--font-display)" }}>
                  Informations de contact
                </h3>
                <div className="flex flex-col gap-5">
                  {[
                    { icon: Mail, label: "Email", value: "info@pebplus.be", href: "mailto:info@pebplus.be" },
                    { icon: Phone, label: "Téléphone", value: "+32 (0)X XX XX XX", href: "tel:+32000000000" },
                    { icon: MapPin, label: "Zone", value: "Région wallonne, Belgique", href: undefined },
                    { icon: Clock, label: "Disponibilité", value: "Lun–Ven : 8h–18h", href: undefined },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-4">
                        <div
                          className="w-9 h-9 rounded-sm flex items-center justify-center shrink-0"
                          style={{ background: "var(--green-pale)" }}
                        >
                          <Icon size={16} style={{ color: "var(--green-mid)" }} />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider mb-1 opacity-50" style={{ fontFamily: "var(--font-body)" }}>{item.label}</p>
                          {item.href ? (
                            <a href={item.href} className="text-sm font-medium hover:underline" style={{ fontFamily: "var(--font-body)", color: "var(--green-mid)" }}>
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm" style={{ fontFamily: "var(--font-body)", color: "var(--charcoal-mid)" }}>{item.value}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="p-7 rounded-sm"
                style={{ background: "var(--green-deep)", color: "var(--cream)" }}
              >
                <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  Tarifs indicatifs
                </h3>
                <div className="flex flex-col gap-3">
                  {[
                    { service: "Certificat PEB standard", price: "à partir de €250" },
                    { service: "Certificat PEB grand bien", price: "à partir de €320" },
                    { service: "Optimisation avant travaux", price: "sur devis" },
                    { service: "Service express (48h)", price: "supplément €50" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2" style={{ borderBottom: i < 3 ? "1px solid rgba(248,244,238,0.08)" : "none" }}>
                      <span className="text-xs" style={{ color: "rgba(248,244,238,0.65)", fontFamily: "var(--font-body)" }}>{item.service}</span>
                      <span className="text-xs font-semibold" style={{ color: "var(--gold-light)", fontFamily: "var(--font-body)" }}>{item.price}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-5 opacity-40" style={{ fontFamily: "var(--font-body)" }}>
                  Devis personnalisé gratuit et sans engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
