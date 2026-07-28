import { createClient } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'
import { createClient as createServerClient } from '@/lib/supabase/server'
import AdminClient from './AdminClient'
import type { Metadata } from 'next'
import type { AdminFormation, AdminVideo, AdminUser, AdminPurchase } from './AdminClient'

export const metadata: Metadata = {
  title: 'Administration | PEB+',
}

function adminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export default async function AdminPage() {
  // Vérification côté serveur (défense en profondeur, en plus du proxy)
  const serverSupabase = await createServerClient()
  const { data: { user } } = await serverSupabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/admin')

  const { data: myProfile } = await serverSupabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()
  if (myProfile?.role !== 'admin') redirect('/')

  const admin = adminClient()

  // Toutes les données en parallèle
  const [
    { data: formations },
    { data: videos },
    { data: profiles },
    { data: formationAccess },
    { data: rawPurchases },
    authUsersResult,
  ] = await Promise.all([
    admin
      .from('formations')
      .select('id, title, description, price_cents, stripe_price_id, is_published, created_at')
      .order('created_at', { ascending: false }),

    admin
      .from('formation_videos')
      .select('id, formation_id, title, cloudflare_video_id, order_index, duration_seconds, notes')
      .order('formation_id')
      .order('order_index'),

    admin
      .from('profiles')
      .select('id, full_name, created_at')
      .order('created_at', { ascending: false }),

    admin
      .from('formation_access')
      .select('user_id, formation_id'),

    admin
      .from('purchases')
      .select('id, user_id, formation_id, amount_cents, status, created_at')
      .order('created_at', { ascending: false })
      .limit(100),

    admin.auth.admin.listUsers({ perPage: 1000 }),
  ])

  const authUsers = authUsersResult.data?.users ?? []
  const emailMap = new Map(authUsers.map(u => [u.id, u.email ?? '']))
  const formationTitleMap = new Map((formations ?? []).map(f => [f.id, f.title]))

  // Construire les utilisateurs enrichis
  const adminUsers: AdminUser[] = (profiles ?? []).map(p => ({
    id: p.id,
    email: emailMap.get(p.id) ?? '—',
    full_name: p.full_name,
    created_at: p.created_at,
    purchased_formations: (formationAccess ?? [])
      .filter(fa => fa.user_id === p.id)
      .map(fa => formationTitleMap.get(fa.formation_id) ?? fa.formation_id),
  }))

  // Construire les achats enrichis
  const adminPurchases: AdminPurchase[] = (rawPurchases ?? []).map(p => ({
    id: p.id,
    user_email: emailMap.get(p.user_id) ?? '—',
    formation_title: formationTitleMap.get(p.formation_id) ?? p.formation_id,
    amount_cents: p.amount_cents,
    status: p.status,
    created_at: p.created_at,
  }))

  return (
    <AdminClient
      formations={(formations ?? []) as AdminFormation[]}
      videos={(videos ?? []) as AdminVideo[]}
      users={adminUsers}
      purchases={adminPurchases}
    />
  )
}
