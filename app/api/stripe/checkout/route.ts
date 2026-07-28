import { createClient } from '@/lib/supabase/server'
import { stripe } from '@/lib/stripe'
import { NextResponse, type NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { formation_id } = await request.json()

    if (!formation_id || typeof formation_id !== 'string') {
      return NextResponse.json({ error: 'formation_id manquant' }, { status: 400 })
    }

    // Vérifie la session utilisateur
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    // Vérifie que l'utilisateur n'a pas déjà accès à cette formation
    const { data: existingAccess } = await supabase
      .from('formation_access')
      .select('id')
      .eq('user_id', user.id)
      .eq('formation_id', formation_id)
      .maybeSingle()

    if (existingAccess) {
      return NextResponse.json({ error: 'Formation déjà achetée' }, { status: 409 })
    }

    // Charge la formation pour récupérer le prix Stripe et le titre
    const { data: formation, error: formationError } = await supabase
      .from('formations')
      .select('id, title, stripe_price_id, is_published')
      .eq('id', formation_id)
      .eq('is_published', true)
      .single()

    if (formationError || !formation) {
      return NextResponse.json({ error: 'Formation introuvable' }, { status: 404 })
    }

    const origin = request.headers.get('origin') ?? ''

    // Crée la session Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: formation.stripe_price_id, quantity: 1 }],
      success_url: `${origin}/formations/${formation_id}/videos?success=true`,
      cancel_url: `${origin}/formations/${formation_id}`,
      customer_email: user.email,
      automatic_tax: { enabled: true },
      metadata: {
        user_id: user.id,
        formation_id: formation.id,
      },
    })

    console.log('[checkout] session.url:', session.url)
    console.log('[checkout] session.id:', session.id)
    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[stripe/checkout]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
