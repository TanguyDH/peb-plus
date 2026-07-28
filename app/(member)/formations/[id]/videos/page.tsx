import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { generateSignedUrl } from '@/lib/cloudflare-stream'
import { VideoPlayer } from '@/components/VideoPlayer'
import { ProcessingScreen } from './ProcessingScreen'
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ success?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('formations')
    .select('title')
    .eq('id', id)
    .single()

  return { title: data ? `${data.title} — Vidéos | PEB+` : 'Formation | PEB+' }
}

export default async function FormationVideosPage({ params, searchParams }: Props) {
  const { id } = await params
  const { success } = await searchParams
  const supabase = await createClient()

  // Vérifie la session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/auth/login?redirect=/formations/${id}/videos`)

  // Vérifie l'accès à la formation
  const { data: access } = await supabase
    .from('formation_access')
    .select('id')
    .eq('user_id', user.id)
    .eq('formation_id', id)
    .maybeSingle()

  if (!access) {
    // Si on arrive depuis Stripe (success=true), le webhook peut ne pas encore
    // avoir inséré l'accès. On affiche un écran intermédiaire qui se recharge.
    if (success === 'true') {
      return <ProcessingScreen formationId={id} />
    }
    redirect(`/formations/${id}`)
  }

  // Charge la formation, les vidéos et la progression en parallèle
  const [{ data: formation }, { data: videos }, { data: progressRows }] = await Promise.all([
    supabase
      .from('formations')
      .select('id, title')
      .eq('id', id)
      .single(),
    supabase
      .from('formation_videos')
      .select('id, title, cloudflare_video_id, order_index, duration_seconds')
      .eq('formation_id', id)
      .order('order_index', { ascending: true }),
    supabase
      .from('video_progress')
      .select('formation_video_id, current_time_seconds, completed')
      .eq('user_id', user.id),
  ])

  if (!formation) redirect('/formations')

  // Construit la map de progression { video_id: { currentTime, completed } }
  const initialProgress: Record<string, { currentTime: number; completed: boolean }> = {}
  for (const p of progressRows ?? []) {
    initialProgress[p.formation_video_id] = {
      currentTime: p.current_time_seconds,
      completed: p.completed,
    }
  }

  // Génère les tokens signés côté serveur — cloudflare_video_id jamais exposé au client
  const videoItems = (videos ?? []).map(v => ({
    id: v.id,
    title: v.title,
    duration_seconds: v.duration_seconds,
    url: generateSignedUrl(v.cloudflare_video_id),
  }))

  return (
    <div className="flex flex-col" style={{ background: 'var(--charcoal)', paddingTop: '64px', height: '100vh', overflow: 'hidden' }}>

      {/* Fil d'Ariane + titre sous le Header principal */}
      <div
        className="flex items-center justify-between px-6 py-3 shrink-0"
        style={{ background: 'var(--green-deep)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-3">
          <Play size={14} style={{ color: 'var(--gold-light)', flexShrink: 0 }} />
          <h1
            className="text-sm font-medium truncate max-w-xs lg:max-w-lg"
            style={{ color: 'rgba(248,244,238,0.9)', fontFamily: 'var(--font-body)' }}
          >
            {formation.title}
          </h1>
        </div>
        <Link
          href={`/formations/${id}`}
          className="hidden sm:flex items-center gap-1.5 text-xs opacity-60 hover:opacity-100 transition-opacity"
          style={{ color: 'var(--cream)', fontFamily: 'var(--font-body)' }}
        >
          <ArrowLeft size={12} />
          Retour
        </Link>
      </div>

      {/* Bandeau succès après achat */}
      {success === 'true' && (
        <div
          className="flex items-center gap-3 px-6 py-3 shrink-0"
          style={{ background: 'var(--green-mid)' }}
        >
          <CheckCircle2 size={16} style={{ color: 'white', flexShrink: 0 }} />
          <p className="text-sm" style={{ color: 'white', fontFamily: 'var(--font-body)' }}>
            Paiement confirmé — bienvenue dans la formation ! Bon apprentissage.
          </p>
        </div>
      )}

      {/* Contenu principal */}
      {videoItems.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center px-6">
          <div>
            <p
              className="text-2xl font-light mb-3"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}
            >
              Les vidéos arrivent bientôt
            </p>
            <p className="text-sm" style={{ color: 'rgba(248,244,238,0.5)', fontFamily: 'var(--font-body)' }}>
              Le contenu de cette formation est en cours de mise en ligne.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-hidden">
          <VideoPlayer videos={videoItems} initialProgress={initialProgress} formationId={id} />
        </div>
      )}
    </div>
  )
}
