@AGENTS.md

# PEB+ — Guide du projet

## Vue d'ensemble

**PEB+** est un site vitrine pour un service de certification PEB (Performance Énergétique des Bâtiments) en Belgique (Région wallonne). Le site propose :
- Informations sur les services (certificat PEB, optimisation avant travaux)
- Une rubrique Formation (en cours de développement)
- Un formulaire de prise de rendez-vous / demande de devis

**Fondateur** : Thibault De Herdt

---

## Stack technique

| Technologie | Version | Usage |
|---|---|---|
| **Next.js** | 16.x (App Router) | Framework React SSR/SSG |
| **React** | 19.x | UI |
| **TypeScript** | 5.x | Typage statique |
| **Tailwind CSS** | 4.x (CSS-based config) | Styles utilitaires |
| **Framer Motion** | latest | Animations (si besoin) |
| **Lucide React** | latest | Icônes |

### Points d'attention version
- **Tailwind v4** : la configuration se fait dans `globals.css` via `@theme`, pas dans `tailwind.config.ts`
- **Next.js 16 / App Router** : toutes les pages sont dans `app/`, les layouts avec `layout.tsx`
- **React 19** : compatible Server Components et Client Components (`"use client"`)

---

## Architecture des fichiers

```
pebPlus/
├── app/
│   ├── layout.tsx              # Layout racine (Header + Footer)
│   ├── globals.css             # Variables CSS, thème, styles globaux
│   ├── page.tsx                # Page d'accueil (/)
│   ├── certificat-peb/
│   │   └── page.tsx            # Page Certificat PEB
│   ├── optimisation-peb/
│   │   └── page.tsx            # Page Optimisation PEB avant travaux
│   ├── formation/
│   │   └── page.tsx            # Page Formation (info + inscription)
│   └── rendez-vous/
│       └── page.tsx            # Formulaire de contact / rendez-vous
├── components/
│   ├── Header.tsx              # Navigation fixe (transparente sur hero)
│   └── Footer.tsx              # Pied de page avec liens et contact
├── public/                     # Assets statiques (images, SVG)
├── CLAUDE.md                   # Ce fichier
├── AGENTS.md                   # Règles Next.js pour agents
└── package.json
```

---

## Design System

### Identité visuelle

**Philosophie** : Eco-professional — vert forêt, crème chaleureux, or ambré. Élégant et accessible.

### Palette de couleurs (CSS variables dans `globals.css`)

```css
--green-deep: #1A3C2E   /* Fond hero, header scroll, footer, CTA dark */
--green-mid:  #2D6A4F   /* Accents, hover, texte coloré */
--green-light:#52B788   /* Éléments subtils, badges */
--green-pale: #D8F3DC   /* Fonds d'icônes, chips légères */
--cream:      #F8F4EE   /* Background principal */
--cream-dark: #EDE8DF   /* Sections alternées */
--gold:       #C9972A   /* Accent principal, bouton CTA gold */
--gold-light: #F2C46D   /* Texte doré sur fond sombre */
--charcoal:   #1A1A18   /* Texte principal */
--charcoal-mid:#3D3D38  /* Texte secondaire */
--gray-warm:  #7A7A72   /* Texte descriptif, sous-titres */
```

### Typographie

- **Display** : `Cormorant Garamond` (titres, citations, H1-H4) — élégant, trustworthy
- **Body** : `Plus Jakarta Sans` (corps, labels, boutons) — moderne, lisible

### Composants CSS réutilisables (classes globales)

| Classe | Usage |
|---|---|
| `.btn-primary` | Bouton principal vert foncé avec hover slide |
| `.btn-outline` | Bouton contour vert |
| `.btn-gold` | Bouton CTA doré (principal sur fonds sombres) |
| `.section-label` | Label de section (or, uppercase, tracking large) |
| `.rule-accent` | Trait décoratif doré (48px × 2px) |
| `.card-hover` | Carte avec hover élévation |
| `.mesh-green` | Background gradient mesh vert |
| `.mesh-dark` | Background gradient mesh sombre |
| `.noise-overlay` | Pseudo-élément texture grain |
| `.animated-underline` | Lien avec underline animé au hover |
| `.fade-in-up` | Animation CSS d'entrée (avec `.delay-100` à `.delay-500`) |

---

## Navigation

| Page | Route | Statut |
|---|---|---|
| Accueil | `/` | Complet |
| Certificat PEB | `/certificat-peb` | Complet |
| Optimisation PEB | `/optimisation-peb` | Complet |
| Formation | `/formation` | Complet (v1 info) |
| Rendez-vous / Contact | `/rendez-vous` | Complet (formulaire client-side) |

---

## Contenu & Fonctionnalités

### Page d'accueil (`/`)
- Hero plein écran sur fond vert avec headline optimisée
- Section 3 piliers (fiabilité, approche, valeur)
- Section "À propos de Thibault" avec espace photo
- Process en 4 étapes
- Teaser section Formation (lien vers `/formation`)
- Témoignages clients (3)
- CTA final double bouton

### Formation (`/formation`)
- **Statut** : v1 informative — pas encore de sessions disponibles
- Présentation de la formation "Comment optimiser son PEB"
- Contenu du programme (6 points)
- Cibles (4 profils)
- CTA d'inscription pour être tenu informé
- **À développer** : système de réservation, calendrier de sessions, paiement

### Formulaire de contact (`/rendez-vous`)
- Formulaire client-side avec validation HTML5
- Champs : nom, email, téléphone, adresse du bien, type de bien, surface, service souhaité, message
- État de succès après soumission
- **À connecter** : API backend ou service email (ex. Resend, Mailchimp, Brevo)

---

## Conventions de code

- **Composants serveur par défaut** — ajouter `"use client"` uniquement si nécessaire (hooks, events)
- **Animations d'entrée** : hook `useInView` (Intersection Observer) dans les pages client
- **Metadata** : exporter `const metadata: Metadata` dans chaque page serveur
- **Images** : utiliser `next/image` avec `width`/`height` ou `fill`
- **Liens** : toujours `next/link` pour la navigation interne
- **Styles** : priorité aux CSS variables du design system, Tailwind pour layout/espacement

---

## Commandes

```bash
npm run dev      # Démarrer en développement (http://localhost:3000)
npm run build    # Build de production
npm run start    # Démarrer le build de production
npm run lint     # ESLint
```

---

## Prochaines évolutions prévues

1. **Intégration formulaire** : connecter le form `/rendez-vous` à un service email (Brevo/Resend)
2. **Photos réelles** : remplacer les placeholders par des photos de Thibault et des chantiers
3. **Système de réservation Formation** : calendrier de sessions, inscription et paiement
4. **Blog / Ressources** : articles SEO sur la réglementation PEB, les aides wallonnes, etc.
5. **Analytics** : Plausible ou Matomo (respect RGPD)
6. **Multi-langue** : FR/NL (Région bruxelloise)
7. **CMS** : envisager Sanity ou Notion pour la gestion du contenu par le client

---

## Contexte légal et sectoriel

- Certification PEB agréée en **Région wallonne** (SPW — Service Public de Wallonie)
- Réglementation : PEB obligatoire pour toute vente/location depuis 2010
- Échelle de notation : A++ (meilleur) → G (moins bon)
- Tarif marché : €200-€400 selon la taille et la région
- Concurrent direct : certificateurs "rapides" (30 min) vs approche approfondie de PEB+
