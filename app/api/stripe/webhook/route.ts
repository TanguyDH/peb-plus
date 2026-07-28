import * as Sentry from '@sentry/nextjs'
import { createClient } from '@supabase/supabase-js'
import { stripe } from '@/lib/stripe'
import { sendPurchaseConfirmation, addToContactList } from '@/lib/brevo'
import { NextResponse, type NextRequest } from 'next/server'
import type Stripe from 'stripe'

// Empêche Next.js de mettre en cache ou bufferiser cette route
export const dynamic = 'force-dynamic'

// Client Supabase admin — bypass complet du RLS via service role key
function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function POST(request: NextRequest) {
  console.log('[webhook] POST reçu')
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Signature manquante' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    // constructEventAsync : recommandé en Stripe 22.x (compatible Node.js et Edge)
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('[webhook] Signature invalide :', err)
    return NextResponse.json({ error: 'Signature invalide' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    try {
      await handleCheckoutCompleted(event.data.object)
    } catch (err) {
      Sentry.captureException(err, { extra: { stripeSessionId: event.data.object.id } })
      console.error('[webhook] Erreur traitement checkout.session.completed :', err)
      // Toujours 200 — Stripe ne retentera pas sur un 2xx
    }
  }

  // Toujours 200 — Stripe ne retentera pas
  return NextResponse.json({ received: true })
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  console.log('[webhook] handleCheckoutCompleted appelé, session.id:', session.id)
  console.log('[webhook] metadata:', JSON.stringify(session.metadata))

  const user_id = session.metadata?.user_id
  const formation_id = session.metadata?.formation_id

  if (!user_id || !formation_id) {
    console.error('[webhook] Métadonnées manquantes :', session.metadata)
    return
  }

  console.log('[webhook] user_id:', user_id, '| formation_id:', formation_id)

  // payment_intent est un string dans un payload webhook (non expandé)
  const stripe_payment_intent =
    typeof session.payment_intent === 'string' ? session.payment_intent : null

  const supabase = createAdminClient()

  // Enregistre l'achat
  const { error: purchaseError } = await supabase.from('purchases').insert({
    user_id,
    formation_id,
    stripe_session_id: session.id,
    stripe_payment_intent,
    amount_cents: session.amount_total,
    status: 'completed',
  })

  if (purchaseError) {
    console.error('[webhook] Erreur insert purchases :', purchaseError)
  } else {
    console.log('[webhook] purchases inséré OK')
  }

  // Débloque l'accès — upsert avec ignoreDuplicates pour gérer les doublons sans erreur
  const { error: accessError } = await supabase
    .from('formation_access')
    .upsert(
      { user_id, formation_id },
      { onConflict: 'user_id,formation_id', ignoreDuplicates: true }
    )

  if (accessError) {
    console.error('[webhook] Erreur upsert formation_access :', accessError)
  } else {
    console.log('[webhook] formation_access inséré OK')
  }

  // Récupère les infos utilisateur et la formation pour les emails
  const [{ data: profile }, { data: formation }] = await Promise.all([
    supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user_id)
      .single(),
    supabase
      .from('formations')
      .select('title')
      .eq('id', formation_id)
      .single(),
  ])

  const userEmail = session.customer_email
  const userName = profile?.full_name ?? session.customer_details?.name ?? 'Client'
  const formationTitle = formation?.title ?? 'Formation PEB+'
  const amountCents = session.amount_total ?? 0

  if (userEmail) {
    // Email de confirmation d'achat
    try {
      await sendPurchaseConfirmation(userEmail, userName, formationTitle, amountCents)
    } catch (err) {
      console.error('[webhook] Erreur envoi email confirmation achat :', err)
    }

    // Ajout à la liste "Acheteurs formations" (ID à configurer dans BREVO_BUYERS_LIST_ID)
    const listId = parseInt(process.env.BREVO_BUYERS_LIST_ID ?? '0', 10)
    if (listId > 0) {
      try {
        await addToContactList(userEmail, userName, listId)
      } catch (err) {
        console.error('[webhook] Erreur ajout liste Brevo :', err)
      }
    }
  }
}
