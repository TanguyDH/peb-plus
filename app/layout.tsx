import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PEB+ | Certificat PEB & Optimisation Énergétique en Belgique",
  description:
    "PEB+ accompagne les propriétaires belges avec des certificats PEB optimisés, des conseils avant travaux et des formations pour améliorer la performance énergétique de votre bien.",
  keywords: "certificat PEB, optimisation PEB, performance énergétique, Belgique, rénovation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
