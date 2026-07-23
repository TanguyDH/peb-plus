import * as Sentry from '@sentry/nextjs'
import { BrevoClient } from '@getbrevo/brevo'
import { NextResponse, type NextRequest } from 'next/server'

const SENDER = { email: 'noreply@pebplus.be', name: 'PEB+' }

const SERVICE_LABELS: Record<string, string> = {
  certificat: 'Certificat PEB',
  optimisation: 'Optimisation PEB avant travaux',
  formation: 'Information formation',
  autre: 'Autre / Question',
}

const TYPE_LABELS: Record<string, string> = {
  maison: 'Maison unifamiliale',
  appartement: 'Appartement',
  immeuble: 'Immeuble de rapport',
  autre: 'Autre',
}

function createBrevoClient() {
  return new BrevoClient({ apiKey: process.env.BREVO_API_KEY! })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nom, email, telephone, adresse, type, surface, service, message } = body

    if (!nom?.trim() || !email?.trim() || !adresse?.trim()) {
      return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide' }, { status: 400 })
    }

    const serviceLabel = SERVICE_LABELS[service] ?? service
    const typeLabel = TYPE_LABELS[type] ?? type
    const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL ?? 'info@pebplus.be'
    const brevo = createBrevoClient()

    await Promise.all([
      // Notification à Thibault avec reply-to sur l'email du client
      brevo.transactionalEmails.sendTransacEmail({
        sender: SENDER,
        to: [{ email: notificationEmail, name: 'Thibault De Herdt' }],
        replyTo: { email, name: nom },
        subject: `Nouvelle demande PEB+ — ${nom} (${serviceLabel})`,
        htmlContent: buildNotificationHtml({ nom, email, telephone, adresse, typeLabel, surface, serviceLabel, message }),
      }),
      // Confirmation automatique au client
      brevo.transactionalEmails.sendTransacEmail({
        sender: SENDER,
        to: [{ email, name: nom }],
        subject: 'Votre demande a bien été reçue — PEB+',
        htmlContent: buildConfirmationHtml({ nom, serviceLabel }),
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (err) {
    Sentry.captureException(err)
    console.error('[contact]', err)
    return NextResponse.json({ error: 'Erreur lors de l\'envoi. Veuillez réessayer.' }, { status: 500 })
  }
}

type NotificationData = {
  nom: string
  email: string
  telephone?: string
  adresse: string
  typeLabel: string
  surface?: string
  serviceLabel: string
  message?: string
}

function buildNotificationHtml(d: NotificationData) {
  const date = new Date().toLocaleString('fr-BE', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })

  const rows: [string, string][] = [
    ['Email', d.email],
    ['Téléphone', d.telephone || '—'],
    ['Adresse du bien', d.adresse],
    ['Type de bien', d.typeLabel],
    ['Surface', d.surface ? `${d.surface} m²` : '—'],
    ['Service souhaité', d.serviceLabel],
    ['Message', d.message || '—'],
  ]

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#F8F4EE;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F4EE;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <tr>
          <td style="background:#1A3C2E;padding:28px 40px;border-radius:4px 4px 0 0;">
            <table width="100%" cellpadding="0" cellspacing="0"><tr>
              <td><span style="font-size:24px;color:#F8F4EE;font-weight:300;">PEB<em style="color:#C9972A;font-style:italic;">+</em></span></td>
              <td align="right"><span style="font-size:11px;color:rgba(248,244,238,0.45);letter-spacing:1px;text-transform:uppercase;">Nouvelle demande</span></td>
            </tr></table>
          </td>
        </tr>

        <tr>
          <td style="background:#ffffff;padding:40px;">
            <h1 style="margin:0 0 4px;font-size:22px;font-weight:500;color:#1A3C2E;">${d.nom}</h1>
            <p style="margin:0 0 28px;font-size:12px;color:#7A7A72;">Reçue le ${date}</p>

            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid rgba(26,60,46,0.1);border-radius:4px;overflow:hidden;margin-bottom:28px;">
              ${rows.map(([label, value], i) => `
              <tr style="background:${i % 2 === 0 ? '#ffffff' : '#F8F4EE'};">
                <td style="padding:11px 16px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#7A7A72;width:150px;vertical-align:top;border-right:1px solid rgba(26,60,46,0.07);">${label}</td>
                <td style="padding:11px 16px;font-size:14px;color:#1A3C2E;white-space:pre-wrap;">${value}</td>
              </tr>`).join('')}
            </table>

            <a href="mailto:${d.email}?subject=Re: Demande PEB+ — ${encodeURIComponent(d.nom)}"
               style="display:inline-block;background:#C9972A;color:#ffffff;text-decoration:none;padding:12px 24px;font-size:13px;font-weight:500;border-radius:2px;">
              Répondre à ${d.nom.split(' ')[0]}
            </a>
          </td>
        </tr>

        <tr>
          <td style="background:#EDE8DF;padding:18px 40px;border-radius:0 0 4px 4px;">
            <p style="margin:0;font-size:11px;color:#7A7A72;">PEB+ · Notification automatique — ne pas répondre à cet email</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function buildConfirmationHtml({ nom, serviceLabel }: { nom: string; serviceLabel: string }) {
  const firstName = nom.split(' ')[0] || nom

  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F8F4EE;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F4EE;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <tr>
          <td style="background:#1A3C2E;padding:32px 40px;border-radius:4px 4px 0 0;">
            <span style="font-size:28px;color:#F8F4EE;font-weight:300;letter-spacing:-0.5px;">
              PEB<em style="color:#C9972A;font-style:italic;">+</em>
            </span>
          </td>
        </tr>

        <tr>
          <td style="background:#ffffff;padding:48px 40px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#C9972A;">Demande reçue</p>
            <div style="width:48px;height:2px;background:#C9972A;margin-bottom:24px;"></div>

            <h1 style="margin:0 0 20px;font-size:32px;font-weight:300;color:#1A3C2E;line-height:1.2;">
              Merci, ${firstName}&nbsp;!
            </h1>

            <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#3D3D38;">
              Votre demande pour un <strong>${serviceLabel}</strong> a bien été reçue.
            </p>
            <p style="margin:0 0 32px;font-size:15px;line-height:1.7;color:#3D3D38;">
              Thibault vous contactera dans les <strong>24 heures ouvrables</strong> avec une offre personnalisée et sans engagement.
            </p>

            <div style="background:#F8F4EE;border-radius:4px;padding:20px 24px;margin-bottom:32px;border-left:3px solid #C9972A;">
              <p style="margin:0;font-size:13px;line-height:1.7;color:#3D3D38;">
                <strong>Une question urgente ?</strong><br>
                Répondez directement à cet email ou appelez le
                <a href="tel:+32000000000" style="color:#2D6A4F;text-decoration:none;">+32 (0)X XX XX XX</a>
              </p>
            </div>

            <a href="https://pebplus.be"
               style="display:inline-block;background:#1A3C2E;color:#F8F4EE;text-decoration:none;padding:14px 28px;font-size:14px;font-weight:500;letter-spacing:0.5px;border-radius:2px;">
              Retour sur PEB+
            </a>
          </td>
        </tr>

        <tr>
          <td style="background:#EDE8DF;padding:24px 40px;border-radius:0 0 4px 4px;">
            <p style="margin:0;font-size:12px;color:#7A7A72;line-height:1.6;">
              PEB+ · Certification énergétique en Région wallonne<br>
              <a href="https://pebplus.be" style="color:#2D6A4F;text-decoration:none;">pebplus.be</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}
