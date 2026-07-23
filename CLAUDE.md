@AGENTS.md

# PEB+ — Guide du projet

## Vue d'ensemble

**PEB+** est une application web pour un service de certification PEB (Performance Énergétique des Bâtiments) en Belgique (Région wallonne). Le projet évolue d'un site vitrine vers une plateforme avec :
- Informations sur les services (certificat PEB, optimisation avant travaux)
- **Formation en ligne payante** : achat via Stripe, accès aux vidéos après paiement
- **Espace membre** : inscription, connexion, accès aux vidéos de formation
- Un formulaire de prise de rendez-vous / demande de devis

**Fondateur** : Thibault De Herdt

---

## Stack technique

### Frontend / Framework
| Technologie | Version | Usage |
|---|---|---|
| **Next.js** | 16.x (App Router) | Framework React SSR/SSG |
| **React** | 19.x | UI |
| **TypeScript** | 5.x | Typage statique |
| **Tailwind CSS** | 4.x (CSS-based config) | Styles utilitaires |
| **Framer Motion** | latest | Animations |
| **Lucide React** | latest | Icônes |

### Backend / Services
| Service | Usage |
|---|---|
| **Supabase** | Auth (inscription/connexion) + PostgreSQL (users, achats, accès) + Row Level Security |
| **Stripe + Stripe Tax** | Paiement formation + TVA belge 21% automatique + factures conformes |
| **Cloudflare Stream** | Hébergement vidéos HLS avec URLs signées (accès protégé) |
| **Brevo** | Emails transactionnels (confirmation achat, bienvenue) + liste marketing |
| **Sentry** | Monitoring erreurs en production |

### Points d'attention version
- **Tailwind v4** : la configuration se fait dans `globals.css` via `@theme`, pas dans `tailwind.config.ts`
- **Next.js 16 / App Router** : toutes les pages sont dans `app/`, les layouts avec `layout.tsx`
- **React 19** : compatible Server Components et Client Components (`"use client"`)
- **Supabase Auth** : utiliser `@supabase/ssr` (pas `@supabase/auth-helpers-nextjs`, déprécié)

---

## Architecture des fichiers

```
pebPlus/
├── app/
│   ├── layout.tsx                    # Layout racine (Header + Footer)
│   ├── globals.css                   # Variables CSS, thème, styles globaux
│   ├── page.tsx                      # Page d'accueil (/)
│   ├── certificat-peb/
│   │   └── page.tsx                  # Page Certificat PEB
│   ├── optimisation-peb/
│   │   └── page.tsx                  # Page Optimisation PEB avant travaux
│   ├── formations/
│   │   ├── page.tsx                  # Catalogue de toutes les formations
│   │   └── [id]/
│   │       ├── page.tsx              # Détail + achat d'une formation
│   │       └── videos/
│   │           └── page.tsx          # Espace membre — vidéos (route protégée)
│   ├── compte/
│   │   └── page.tsx                  # Mes formations achetées (route protégée)
│   ├── rendez-vous/
│   │   └── page.tsx                  # Formulaire de contact / rendez-vous
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx              # Page de connexion
│   │   ├── register/
│   │   │   └── page.tsx              # Page d'inscription
│   │   └── callback/
│   │       └── route.ts              # Callback OAuth / magic link Supabase
│   ├── admin/
│   │   └── page.tsx                  # Interface admin (route protégée admin)
│   └── api/
│       ├── stripe/
│       │   ├── checkout/
│       │   │   └── route.ts          # Création session Stripe Checkout (prend formation_id)
│       │   └── webhook/
│       │       └── route.ts          # Webhook Stripe → déblocage accès formation
│       └── videos/
│           └── signed-url/
│               └── route.ts          # Génération URLs signées Cloudflare Stream
├── components/
│   ├── Header.tsx                    # Navigation avec état auth (connecté/non)
│   ├── Footer.tsx                    # Pied de page
│   └── VideoPlayer.tsx               # Lecteur vidéo Cloudflare Stream
├── lib/
│   ├── supabase/
│   │   ├── client.ts                 # Client Supabase côté navigateur
│   │   ├── server.ts                 # Client Supabase côté serveur
│   │   └── middleware.ts             # Refresh session auth
│   ├── stripe.ts                     # Client Stripe
│   └── cloudflare-stream.ts          # Client Cloudflare Stream
├── proxy.ts                          # Protection des routes (auth requise) — Next.js 16 "proxy" convention
├── public/                           # Assets statiques
├── CLAUDE.md                         # Ce fichier
├── AGENTS.md                         # Règles Next.js pour agents
└── package.json
```

---

## Schéma base de données Supabase

```sql
-- Géré par Supabase Auth
auth.users (id, email, created_at, ...)

-- Profil utilisateur
profiles (
  id uuid references auth.users PRIMARY KEY,
  full_name text,
  role text DEFAULT 'user',   -- 'user' | 'admin'
  created_at timestamptz
)

-- Catalogue des formations (source de vérité)
formations (
  id text PRIMARY KEY,            -- ex: 'formation-optimisation-peb'
  title text NOT NULL,            -- 'Comment optimiser son PEB'
  description text,
  price_cents int NOT NULL,       -- 4900 = 49,00 €
  stripe_price_id text NOT NULL,  -- 'price_xxxxx' dans Stripe
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
)

-- Achats
purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid references profiles(id),
  stripe_session_id text UNIQUE,
  stripe_payment_intent text,
  formation_id text references formations(id),
  amount_cents int,
  status text DEFAULT 'pending',  -- 'pending' | 'completed' | 'refunded'
  created_at timestamptz DEFAULT now()
)

-- Accès formation (créé après paiement confirmé par webhook Stripe)
formation_access (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid references profiles(id),
  formation_id text references formations(id),
  granted_at timestamptz DEFAULT now(),
  UNIQUE(user_id, formation_id)
)

-- Vidéos d'une formation
formation_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  formation_id text references formations(id),
  title text NOT NULL,
  cloudflare_video_id text NOT NULL,
  order_index int NOT NULL,
  duration_seconds int,
  created_at timestamptz DEFAULT now()
)
```

### Politiques RLS importantes
- `profiles` : lecture/écriture uniquement sur sa propre ligne (`auth.uid() = id`)
- `formations` : lecture publique si `is_published = true`, écriture admin uniquement
- `purchases` : lecture uniquement sur ses propres achats
- `formation_access` : lecture uniquement sur ses propres accès
- `formation_videos` : lecture uniquement si l'utilisateur a un accès dans `formation_access`

---

## Flux principaux

### Flux achat formation
1. Utilisateur sur `/formations/[id]` → clique "Acheter"
2. Si non connecté → redirect vers `/auth/login?redirect=/formations/[id]`
3. Connecté → POST `/api/stripe/checkout` avec `{ formation_id }` → cherche `stripe_price_id` dans Supabase → crée session Stripe Checkout
4. Paiement sur Stripe → redirect vers `/formations/[id]/videos?success=true`
5. Webhook Stripe (`checkout.session.completed`) → insert dans `purchases` + `formation_access`
6. Utilisateur accède aux vidéos via URLs signées Cloudflare Stream

### Flux accès vidéos
1. Route `/formations/[id]/videos` protégée par middleware (auth obligatoire)
2. Server Component vérifie `formation_access` (user_id + formation_id) dans Supabase (RLS)
3. Si accès → charge `formation_videos` filtrées par `formation_id`, triées par `order_index`
4. Appel `/api/videos/signed-url` pour chaque vidéo
5. Cloudflare Stream génère une URL signée valide 1h
6. Lecteur vidéo HLS dans le navigateur

### Flux authentification
- Inscription : email + mot de passe via Supabase Auth
- Connexion : email + mot de passe
- Callback magic link / OAuth géré par `/auth/callback/route.ts`
- Session persistée via cookies HTTP-only (middleware Supabase SSR)

---

## Variables d'environnement

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Cloudflare Stream
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_STREAM_API_TOKEN=
CLOUDFLARE_STREAM_SIGNING_KEY_ID=
CLOUDFLARE_STREAM_SIGNING_PRIVATE_KEY=

# Brevo
BREVO_API_KEY=

# Sentry
NEXT_PUBLIC_SENTRY_DSN=
SENTRY_AUTH_TOKEN=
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

| Page | Route | Statut | Auth |
|---|---|---|---|
| Accueil | `/` | Complet | Public |
| Certificat PEB | `/certificat-peb` | Complet | Public |
| Optimisation PEB | `/optimisation-peb` | Complet | Public |
| Catalogue formations | `/formations` | À créer | Public |
| Détail formation | `/formations/[id]` | À créer | Public |
| Vidéos formation | `/formations/[id]/videos` | À créer | Membre ayant acheté |
| Connexion | `/auth/login` | À créer | Public |
| Inscription | `/auth/register` | À créer | Public |
| Mon compte | `/compte` | À créer | Connecté |
| Rendez-vous / Contact | `/rendez-vous` | Complet | Public |
| Admin | `/admin` | À créer | Admin uniquement |

---

## Conventions de code

- **Composants serveur par défaut** — ajouter `"use client"` uniquement si nécessaire (hooks, events)
- **Supabase côté serveur** : toujours utiliser `lib/supabase/server.ts` dans les Server Components et API routes
- **Supabase côté client** : utiliser `lib/supabase/client.ts` uniquement dans les Client Components
- **Protection des routes** : via `middleware.ts` (redirection si non authentifié)
- **Vérification accès formation** : toujours côté serveur via RLS Supabase, jamais côté client seul
- **URLs vidéos** : toujours des URLs signées Cloudflare (jamais exposer l'ID de vidéo directement)
- **Webhooks Stripe** : toujours vérifier la signature (`stripe.webhooks.constructEvent`)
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

## Roadmap

### Phase 1 — Fondations (auth + paiement + vidéos)
1. Installer et configurer Supabase (auth, base de données, RLS)
2. Pages auth : inscription, connexion, callback
3. Middleware de protection des routes
4. Intégration Stripe Checkout + webhook (multi-formations)
5. Intégration Cloudflare Stream + URLs signées
6. Pages catalogue `/formations` + détail `/formations/[id]`
7. Page `/formations/[id]/videos` (espace membre)
8. Page `/compte` (mes formations achetées)
9. Mise à jour Header (état connecté/non connecté)

### Phase 2 — Emails et monitoring
10. Intégration Brevo (confirmation achat, bienvenue)
11. Intégration Sentry (monitoring erreurs)
12. Connexion formulaire `/rendez-vous` → Brevo

### Phase 3 — Admin et contenu
13. Interface admin `/admin` (gestion formations, vidéos, utilisateurs, achats)
14. Upload vidéos via Cloudflare Stream API

### Phase 4 — Évolutions futures
- Photos réelles (Thibault + chantiers)
- Blog / articles SEO sur la réglementation PEB
- Analytics RGPD-friendly (Plausible ou Matomo)
- Multi-langue FR/NL (Région bruxelloise)
- Sessions de formation en live (calendrier + réservation)

---

## Contexte légal et sectoriel

- Certification PEB agréée en **Région wallonne** (SPW — Service Public de Wallonie)
- Réglementation : PEB obligatoire pour toute vente/location depuis 2010
- Échelle de notation : A++ (meilleur) → G (moins bon)
- Tarif marché : €200-€400 selon la taille et la région
- **TVA** : 21% sur les biens numériques (formation en ligne) — géré par Stripe Tax
- Concurrent direct : certificateurs "rapides" (30 min) vs approche approfondie de PEB+
