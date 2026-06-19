"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/certificat-peb", label: "Certificat PEB" },
  { href: "/optimisation-peb", label: "Optimisation PEB" },
  { href: "/formation", label: "Formation" },
  { href: "/rendez-vous", label: "Rendez-vous", highlight: true },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled || !isHome
          ? "rgba(248, 244, 238, 0.96)"
          : "transparent",
        backdropFilter: scrolled || !isHome ? "blur(12px)" : "none",
        borderBottom: scrolled || !isHome ? "1px solid rgba(26,60,46,0.08)" : "none",
        boxShadow: scrolled ? "0 2px 32px rgba(26,60,46,0.07)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:scale-105"
              style={{ background: "var(--green-deep)" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L3 8v10h5v-6h4v6h5V8L10 2z" fill="white" fillOpacity="0.9" />
                <path d="M10 2L3 8" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <span
              className="text-2xl font-light tracking-tight transition-colors duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: scrolled || !isHome ? "var(--green-deep)" : isHome ? "var(--cream)" : "var(--green-deep)",
              }}
            >
              PEB
              <span style={{ color: "var(--gold)", fontStyle: "italic" }}>+</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.highlight ? (
                <Link key={link.href} href={link.href} className="btn-primary">
                  <span>{link.label}</span>
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="animated-underline text-sm font-medium tracking-wide transition-colors duration-300"
                  style={{
                    color: scrolled || !isHome ? "var(--charcoal-mid)" : isHome ? "rgba(248,244,238,0.85)" : "var(--charcoal-mid)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 rounded transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ color: scrolled || !isHome ? "var(--green-deep)" : isHome ? "var(--cream)" : "var(--green-deep)" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: menuOpen ? "400px" : "0",
          backgroundColor: "rgba(248, 244, 238, 0.98)",
          backdropFilter: "blur(12px)",
        }}
      >
        <nav className="flex flex-col px-6 py-6 gap-5 border-t" style={{ borderColor: "rgba(26,60,46,0.08)" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium"
              style={{
                fontFamily: "var(--font-body)",
                color: link.highlight ? "var(--green-mid)" : "var(--charcoal)",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
