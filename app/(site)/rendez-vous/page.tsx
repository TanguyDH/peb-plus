"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

type FormState = {
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  type: string;
  surface: string;
  service: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  nom: "",
  email: "",
  telephone: "",
  adresse: "",
  type: "maison",
  surface: "",
  service: "certificat",
  message: "",
};

export default function RendezVousPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error ?? "Une erreur est survenue. Veuillez réessayer.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage("Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.");
      setStatus("error");
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-sm text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-green-700/20";
  const inputStyle = {
    background: "var(--cream)",
    border: "1px solid rgba(26,60,46,0.15)",
    fontFamily: "var(--font-body)",
    color: "var(--charcoal)",
  };
  const labelStyle = {
    color: "var(--charcoal-mid)",
    fontFamily: "var(--font-body)",
  };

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

            {/* Form column */}
            <div className="lg:col-span-2">
              {status === "success" ? (
                <div
                  className="p-12 rounded-sm text-center"
                  style={{ background: "var(--white)", border: "1px solid rgba(26,60,46,0.07)" }}
                >
                  <CheckCircle2 size={48} style={{ color: "var(--green-mid)", margin: "0 auto 24px" }} />
                  <h2 className="text-3xl font-light mb-4" style={{ fontFamily: "var(--font-display)" }}>
                    Demande envoyée&nbsp;!
                  </h2>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "var(--charcoal-mid)", fontFamily: "var(--font-body)" }}>
                    Merci pour votre demande. Un email de confirmation vient d&apos;être envoyé à{" "}
                    <strong>{form.email}</strong>. Thibault vous contactera dans les 24 heures ouvrables.
                  </p>
                  <button
                    onClick={() => { setForm(INITIAL_FORM); setStatus("idle"); }}
                    className="text-sm underline opacity-50 hover:opacity-100 transition-opacity"
                    style={{ fontFamily: "var(--font-body)", color: "var(--charcoal-mid)" }}
                  >
                    Envoyer une nouvelle demande
                  </button>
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

                  {/* Nom + Email */}
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Jean Dupont"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jean@exemple.be"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Téléphone + Type */}
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="telephone"
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="+32 4XX XX XX XX"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Type de bien
                      </label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className={inputClass + " appearance-none"}
                        style={inputStyle}
                      >
                        <option value="maison">Maison unifamiliale</option>
                        <option value="appartement">Appartement</option>
                        <option value="immeuble">Immeuble de rapport</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  {/* Adresse */}
                  <div className="mb-5">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                      Adresse du bien *
                    </label>
                    <input
                      type="text"
                      name="adresse"
                      required
                      value={form.adresse}
                      onChange={handleChange}
                      placeholder="Rue de l'exemple 1, 4000 Liège"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>

                  {/* Surface + Service */}
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Surface approximative (m²)
                      </label>
                      <input
                        type="number"
                        name="surface"
                        value={form.surface}
                        onChange={handleChange}
                        placeholder="120"
                        min="0"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                        Service souhaité
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={inputClass + " appearance-none"}
                        style={inputStyle}
                      >
                        <option value="certificat">Certificat PEB</option>
                        <option value="optimisation">Optimisation PEB avant travaux</option>
                        <option value="formation">Information formation</option>
                        <option value="autre">Autre / Question</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-8">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={labelStyle}>
                      Message (optionnel)
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Informations complémentaires, date souhaitée, urgence..."
                      className={inputClass + " resize-none"}
                      style={inputStyle}
                    />
                  </div>

                  {/* Error banner */}
                  {status === "error" && errorMessage && (
                    <div
                      className="flex items-start gap-3 mb-6 px-4 py-3 rounded-sm"
                      style={{ background: "rgba(185,28,28,0.06)", border: "1px solid rgba(185,28,28,0.15)" }}
                    >
                      <AlertCircle size={16} className="shrink-0 mt-0.5" style={{ color: "#B91C1C" }} />
                      <p className="text-sm" style={{ color: "#B91C1C", fontFamily: "var(--font-body)" }}>
                        {errorMessage}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full text-center flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Envoi en cours…</span>
                      </>
                    ) : (
                      <span>Envoyer ma demande</span>
                    )}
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
