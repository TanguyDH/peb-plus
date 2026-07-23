'use client'

import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

export function BuyButton({ formationId }: { formationId: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleBuy() {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formation_id: formationId }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Une erreur est survenue.')
        setLoading(false)
        return
      }

      // Redirige vers Stripe Checkout
      window.location.href = data.url
    } catch {
      setError('Impossible de contacter le serveur.')
      setLoading(false)
    }
  }

  return (
    <div>
      {error && (
        <p
          className="mb-4 text-sm px-4 py-3 rounded-sm"
          style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B' }}
        >
          {error}
        </p>
      )}
      <button
        onClick={handleBuy}
        disabled={loading}
        className="btn-gold inline-flex items-center gap-3 w-full justify-center"
        style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {!loading && <ShoppingCart size={16} />}
        <span>{loading ? 'Redirection vers le paiement…' : 'Acheter la formation'}</span>
      </button>
    </div>
  )
}
