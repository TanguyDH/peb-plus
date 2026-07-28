import { createSign } from 'crypto'

function base64url(value: string | Buffer): string {
  const buf = typeof value === 'string' ? Buffer.from(value) : value
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

/**
 * Génère un token signé JWT (RS256) pour Cloudflare Stream, valide 1 heure.
 * Ce token est passé directement comme `src` au composant <Stream /> de
 * @cloudflare/stream-react, qui construit l'URL iframe depuis ce token.
 */
export function generateSignedUrl(videoId: string): string {
  // Fallback de développement : si la valeur ressemble à une URL, on la retourne telle quelle
  if (videoId.startsWith('http://') || videoId.startsWith('https://')) {
    return videoId
  }

  const keyId = process.env.CLOUDFLARE_STREAM_SIGNING_KEY_ID!
  const privateKeyBase64 = process.env.CLOUDFLARE_STREAM_SIGNING_PRIVATE_KEY!

  // Cloudflare fournit la clé privée encodée en base64 (format PEM)
  const privateKeyPem = Buffer.from(privateKeyBase64, 'base64').toString('utf-8')

  const now = Math.floor(Date.now() / 1000)

  const header = base64url(JSON.stringify({ alg: 'RS256', kid: keyId }))
  const payload = base64url(
    JSON.stringify({
      sub: videoId,
      kid: keyId,
      exp: now + 3600, // expire dans 1 heure
      nbf: now - 60,   // tolérance de 60s pour les décalages d'horloge
    })
  )

  const signingInput = `${header}.${payload}`

  const signer = createSign('RSA-SHA256')
  signer.update(signingInput)
  const signature = base64url(signer.sign(privateKeyPem))

  // Token JWT pur — <Stream src={token} /> construit l'iframe cloudflarestream.com
  return `${signingInput}.${signature}`
}
