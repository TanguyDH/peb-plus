import * as Sentry from '@sentry/nextjs'
import { createClient } from '@/lib/supabase/server'
import { generateSignedUrl } from '@/lib/cloudflare-stream'
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const formation_id = request.nextUrl.searchParams.get('formation_id')

    if (!formation_id) {
      return NextResponse.json({ error: 'formation_id manquant' }, { status: 400 })
    }

    // Vérifie la session utilisateur
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    // Vérifie que l'utilisateur a bien acheté cette formation (RLS en renfort)
    const { data: access } = await supabase
      .from('formation_access')
      .select('id')
      .eq('user_id', user.id)
      .eq('formation_id', formation_id)
      .maybeSingle()

    if (!access) {
      return NextResponse.json({ error: 'Accès non autorisé' }, { status: 403 })
    }

    // Charge les vidéos de la formation triées par order_index
    const { data: videos, error: videosError } = await supabase
      .from('formation_videos')
      .select('id, title, cloudflare_video_id, order_index, duration_seconds')
      .eq('formation_id', formation_id)
      .order('order_index', { ascending: true })

    if (videosError) {
      console.error('[signed-url] Erreur chargement vidéos :', videosError)
      return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
    }

    if (!videos || videos.length === 0) {
      return NextResponse.json([])
    }

    // Génère une URL signée pour chaque vidéo — cloudflare_video_id jamais exposé
    const result = videos.map(video => ({
      id: video.id,
      title: video.title,
      duration_seconds: video.duration_seconds,
      url: generateSignedUrl(video.cloudflare_video_id),
    }))

    return NextResponse.json(result)
  } catch (err) {
    Sentry.captureException(err)
    console.error('[signed-url]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
