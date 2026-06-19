import Link from "next/link";
import { Mail, Phone, MapPin, Share2, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--green-deep)", color: "var(--cream)" }}
    >
      {/* Decorative top border */}
      <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-sm flex items-center justify-center" style={{ background: "rgba(248,244,238,0.12)" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L3 8v10h5v-6h4v6h5V8L10 2z" fill="white" fillOpacity="0.9" />
                </svg>
              </div>
              <span className="text-2xl font-light" style={{ fontFamily: "var(--font-display)", color: "var(--cream)" }}>
                PEB<span style={{ color: "var(--gold-light)", fontStyle: "italic" }}>+</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed opacity-70" style={{ fontFamily: "var(--font-body)" }}>
              Votre expert en certification et optimisation énergétique en Belgique. Un service humain, rigoureux et orienté résultats.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="opacity-50 hover:opacity-100 transition-opacity">
                <Share2 size={18} />
              </a>
              <a href="#" aria-label="LinkedIn" className="opacity-50 hover:opacity-100 transition-opacity">
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold-light)", fontFamily: "var(--font-body)" }}>
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/certificat-peb", label: "Certificat PEB" },
                { href: "/optimisation-peb", label: "Optimisation PEB" },
                { href: "/formation", label: "Formation" },
                { href: "/rendez-vous", label: "Prendre rendez-vous" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-65 hover:opacity-100 transition-opacity animated-underline"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold-light)", fontFamily: "var(--font-body)" }}>
              Informations
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/faq", label: "FAQ" },
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/confidentialite", label: "Politique de confidentialité" },
                { href: "/cookies", label: "Cookies" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-65 hover:opacity-100 transition-opacity"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold-light)", fontFamily: "var(--font-body)" }}>
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 opacity-60" />
                <a href="mailto:info@pebplus.be" className="text-sm opacity-65 hover:opacity-100 transition-opacity" style={{ fontFamily: "var(--font-body)" }}>
                  info@pebplus.be
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 opacity-60" />
                <a href="tel:+32000000000" className="text-sm opacity-65 hover:opacity-100 transition-opacity" style={{ fontFamily: "var(--font-body)" }}>
                  +32 (0)X XX XX XX
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 opacity-60" />
                <span className="text-sm opacity-65" style={{ fontFamily: "var(--font-body)" }}>
                  Belgique
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(248,244,238,0.1)" }}>
          <p className="text-xs opacity-40" style={{ fontFamily: "var(--font-body)" }}>
            © {new Date().getFullYear()} PEB+. Tous droits réservés.
          </p>
          <p className="text-xs opacity-30" style={{ fontFamily: "var(--font-body)" }}>
            Certificateur agréé en Région wallonne
          </p>
        </div>
      </div>
    </footer>
  );
}
