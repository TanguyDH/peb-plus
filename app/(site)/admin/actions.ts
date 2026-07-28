'use server'

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'

function adminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function createFormation(formData: FormData) {
  const id = (formData.get('id') as string)?.trim().toLowerCase().replace(/\s+/g, '-')
  const title = (formData.get('title') as string)?.trim()
  const description = (formData.get('description') as string)?.trim() || null
  const price_euros = parseFloat(formData.get('price_euros') as string)
  const stripe_price_id = (formData.get('stripe_price_id') as string)?.trim()

  if (!id || !title || isNaN(price_euros) || !stripe_price_id) {
    return { error: 'Tous les champs obligatoires sont requis' }
  }

  const price_cents = Math.round(price_euros * 100)

  const { error } = await adminClient().from('formations').insert({
    id,
    title,
    description,
    price_cents,
    stripe_price_id,
    is_published: false,
  })

  if (error) return { error: error.message }
  revalidatePath('/admin')
  return { success: true }
}

export async function toggleFormationPublished(formationId: string, current: boolean) {
  const { error } = await adminClient()
    .from('formations')
    .update({ is_published: !current })
    .eq('id', formationId)

  if (error) return { error: error.message }
  revalidatePath('/admin')
  return { success: true }
}

export async function addVideo(formData: FormData) {
  const formation_id = (formData.get('formation_id') as string)?.trim()
  const title = (formData.get('title') as string)?.trim()
  const cloudflare_video_id = (formData.get('cloudflare_video_id') as string)?.trim()
  const order_index = parseInt(formData.get('order_index') as string, 10)
  const dur = formData.get('duration_seconds') as string
  const duration_seconds = dur ? parseInt(dur, 10) : null
  const notes = (formData.get('notes') as string)?.trim() || null

  if (!formation_id || !title || !cloudflare_video_id || isNaN(order_index)) {
    return { error: 'Champs requis manquants' }
  }

  const { error } = await adminClient().from('formation_videos').insert({
    formation_id,
    title,
    cloudflare_video_id,
    order_index,
    duration_seconds: duration_seconds && !isNaN(duration_seconds) ? duration_seconds : null,
    notes,
  })

  if (error) return { error: error.message }
  revalidatePath('/admin')
  return { success: true }
}

export async function deleteVideo(videoId: string) {
  const { error } = await adminClient()
    .from('formation_videos')
    .delete()
    .eq('id', videoId)

  if (error) return { error: error.message }
  revalidatePath('/admin')
  return { success: true }
}

export async function updatePurchaseStatus(purchaseId: string, status: string) {
  const { error } = await adminClient()
    .from('purchases')
    .update({ status })
    .eq('id', purchaseId)

  if (error) return { error: error.message }
  revalidatePath('/admin')
  return { success: true }
}
