-- ============================================================
-- PEB+ — Schéma initial
-- ============================================================

-- ------------------------------------------------------------
-- PROFILES
-- Créé automatiquement à l'inscription via trigger sur auth.users
-- ------------------------------------------------------------
create table public.profiles (
  id         uuid        not null references auth.users (id) on delete cascade,
  full_name  text,
  role       text        not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  constraint profiles_pkey primary key (id)
);

alter table public.profiles enable row level security;

create policy "profiles: lecture par propriétaire"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: modification par propriétaire"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ------------------------------------------------------------
-- FORMATIONS
-- Catalogue des formations disponibles à l'achat
-- ------------------------------------------------------------
create table public.formations (
  id               text        not null,
  title            text        not null,
  description      text,
  price_cents      int         not null check (price_cents > 0),
  stripe_price_id  text        not null,
  is_published     boolean     not null default false,
  created_at       timestamptz not null default now(),
  constraint formations_pkey primary key (id)
);

alter table public.formations enable row level security;

create policy "formations: lecture publique si publiée"
  on public.formations for select
  using (is_published = true);

-- Les insertions/modifications sont réservées au backend (service role key).

-- ------------------------------------------------------------
-- PURCHASES
-- Historique des achats (un enregistrement par transaction Stripe)
-- ------------------------------------------------------------
create table public.purchases (
  id                     uuid        not null default gen_random_uuid(),
  user_id                uuid        not null references public.profiles (id) on delete cascade,
  stripe_session_id      text        unique,
  stripe_payment_intent  text,
  formation_id           text        not null references public.formations (id),
  amount_cents           int,
  status                 text        not null default 'pending' check (status in ('pending', 'completed', 'refunded')),
  created_at             timestamptz not null default now(),
  constraint purchases_pkey primary key (id)
);

alter table public.purchases enable row level security;

create policy "purchases: lecture par propriétaire"
  on public.purchases for select
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- FORMATION_ACCESS
-- Droits d'accès à une formation (créé par le webhook Stripe)
-- ------------------------------------------------------------
create table public.formation_access (
  id           uuid        not null default gen_random_uuid(),
  user_id      uuid        not null references public.profiles (id) on delete cascade,
  formation_id text        not null references public.formations (id),
  granted_at   timestamptz not null default now(),
  constraint formation_access_pkey    primary key (id),
  constraint formation_access_unique  unique (user_id, formation_id)
);

alter table public.formation_access enable row level security;

create policy "formation_access: lecture par propriétaire"
  on public.formation_access for select
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- FORMATION_VIDEOS
-- Vidéos appartenant à une formation (hébergées sur Cloudflare Stream)
-- ------------------------------------------------------------
create table public.formation_videos (
  id                   uuid        not null default gen_random_uuid(),
  formation_id         text        not null references public.formations (id) on delete cascade,
  title                text        not null,
  cloudflare_video_id  text        not null,
  order_index          int         not null,
  duration_seconds     int,
  created_at           timestamptz not null default now(),
  constraint formation_videos_pkey primary key (id)
);

alter table public.formation_videos enable row level security;

create policy "formation_videos: lecture si accès formation"
  on public.formation_videos for select
  using (
    exists (
      select 1
      from public.formation_access fa
      where fa.user_id      = auth.uid()
        and fa.formation_id = formation_videos.formation_id
    )
  );

-- ------------------------------------------------------------
-- TRIGGER : création automatique du profil à l'inscription
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'user'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
