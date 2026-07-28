import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/videos/progress?formation_id=xxx
// Retourne la progression de l'utilisateur pour tous les vidéos d'une formation
export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })

  const formationId = request.nextUrl.searchParams.get('formation_id')
  if (!formationId) return NextResponse.json({ error: 'formation_id manquant' }, { status: 400 })

  // Récupère les IDs des vidéos de cette formation
  const { data: videos } = await supabase
    .from('formation_videos')
    .select('id')
    .eq('formation_id', formationId)

  if (!videos || videos.length === 0) return NextResponse.json({})

  const videoIds = videos.map(v => v.id)

  const { data: progress } = await supabase
    .from('video_progress')
    .select('formation_video_id, current_time_seconds, completed')
    .eq('user_id', user.id)
    .in('formation_video_id', videoIds)

  // Transforme en map { video_id: { currentTime, completed } }
  const progressMap: Record<string, { currentTime: number; completed: boolean }> = {}
  for (const p of progress ?? []) {
    progressMap[p.formation_video_id] = {
      currentTime: p.current_time_seconds,
      completed: p.completed,
    }
  }

  return NextResponse.json(progressMap)
}

// POST /api/videos/progress
// Upsert la progression pour une vidéo
export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })

  const { formation_video_id, current_time_seconds, completed } = await request.json()

  if (!formation_video_id) {
    return NextResponse.json({ error: 'formation_video_id manquant' }, { status: 400 })
  }

  const { error } = await supabase
    .from('video_progress')
    .upsert(
      {
        user_id: user.id,
        formation_video_id,
        current_time_seconds: current_time_seconds ?? 0,
        completed: completed ?? false,
      },
      { onConflict: 'user_id,formation_video_id' }
    )

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
