import { BrevoClient } from '@getbrevo/brevo'

function createBrevoClient() {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) throw new Error('BREVO_API_KEY non définie')
  return new BrevoClient({ apiKey })
}

const SENDER = { email: 'noreply@pebplus.be', name: 'PEB+' }

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const client = createBrevoClient()
  const firstName = name.split(' ')[0] || name

  await client.transactionalEmails.sendTransacEmail({
    sender: SENDER,
    to: [{ email, name }],
    subject: 'Bienvenue sur PEB+ — votre espace est prêt',
    htmlContent: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F8F4EE;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F4EE;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:#1A3C2E;padding:32px 40px;border-radius:4px 4px 0 0;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <span style="font-size:28px;color:#F8F4EE;font-weight:300;letter-spacing:-0.5px;">
                    PEB<em style="color:#C9972A;font-style:italic;">+</em>
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#ffffff;padding:48px 40px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#C9972A;">
              Bienvenue
            </p>
            <div style="width:48px;height:2px;background:#C9972A;margin-bottom:24px;"></div>
            <h1 style="margin:0 0 20px;font-size:32px;font-weight:300;color:#1A3C2E;line-height:1.2;">
              Bonjour, ${firstName} !
            </h1>
            <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#3D3D38;">
              Votre compte PEB+ a bien été créé. Vous pouvez désormais accéder à votre espace membre, consulter notre catalogue de formations et planifier votre rendez-vous.
            </p>
            <p style="margin:0 0 32px;font-size:15px;line-height:1.7;color:#3D3D38;">
              Si vous avez des questions, répondez simplement à cet email — Thibault vous répondra personnellement.
            </p>
            <a href="https://pebplus.be/formations"
               style="display:inline-block;background:#1A3C2E;color:#F8F4EE;text-decoration:none;padding:14px 28px;font-size:14px;font-weight:500;letter-spacing:0.5px;border-radius:2px;">
              Découvrir les formations
            </a>
          </td>
        </tr>

        <!-- Footer -->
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
</html>`,
  })
}

export async function sendPurchaseConfirmation(
  email: string,
  name: string,
  formationTitle: string,
  amountCents: number
): Promise<void> {
  const client = createBrevoClient()
  const firstName = name.split(' ')[0] || name
  const amountFormatted = (amountCents / 100).toFixed(2).replace('.', ',')
  const amountHtva = (amountCents / 100 / 1.21).toFixed(2).replace('.', ',')

  await client.transactionalEmails.sendTransacEmail({
    sender: SENDER,
    to: [{ email, name }],
    subject: `Votre accès à "${formationTitle}" est confirmé — PEB+`,
    htmlContent: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F8F4EE;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F4EE;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:#1A3C2E;padding:32px 40px;border-radius:4px 4px 0 0;">
            <span style="font-size:28px;color:#F8F4EE;font-weight:300;letter-spacing:-0.5px;">
              PEB<em style="color:#C9972A;font-style:italic;">+</em>
            </span>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#ffffff;padding:48px 40px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#C9972A;">
              Achat confirmé
            </p>
            <div style="width:48px;height:2px;background:#C9972A;margin-bottom:24px;"></div>
            <h1 style="margin:0 0 20px;font-size:32px;font-weight:300;color:#1A3C2E;line-height:1.2;">
              Merci, ${firstName} !
            </h1>
            <p style="margin:0 0 28px;font-size:15px;line-height:1.7;color:#3D3D38;">
              Votre paiement a bien été reçu. Votre accès à la formation est immédiatement disponible.
            </p>

            <!-- Récapitulatif -->
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid rgba(26,60,46,0.1);border-radius:4px;margin-bottom:32px;">
              <tr>
                <td style="padding:20px 24px;border-bottom:1px solid rgba(26,60,46,0.07);">
                  <p style="margin:0 0 4px;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#7A7A72;">Formation</p>
                  <p style="margin:0;font-size:16px;font-weight:500;color:#1A3C2E;">${formationTitle}</p>
                </td>
              </tr>
              <tr>
                <td style="padding:20px 24px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="font-size:13px;color:#7A7A72;">Montant HTVA</td>
                      <td align="right" style="font-size:13px;color:#3D3D38;">${amountHtva} €</td>
                    </tr>
                    <tr>
                      <td style="font-size:13px;color:#7A7A72;padding-top:6px;">TVA 21%</td>
                      <td align="right" style="font-size:13px;color:#3D3D38;padding-top:6px;">${((amountCents / 100) - parseFloat(amountHtva.replace(',', '.'))).toFixed(2).replace('.', ',')} €</td>
                    </tr>
                    <tr>
                      <td style="font-size:15px;font-weight:600;color:#1A3C2E;padding-top:12px;border-top:1px solid rgba(26,60,46,0.07);">Total TTC</td>
                      <td align="right" style="font-size:15px;font-weight:600;color:#1A3C2E;padding-top:12px;border-top:1px solid rgba(26,60,46,0.07);">${amountFormatted} €</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <a href="https://pebplus.be/compte"
               style="display:inline-block;background:#C9972A;color:#ffffff;text-decoration:none;padding:14px 28px;font-size:14px;font-weight:500;letter-spacing:0.5px;border-radius:2px;">
              Accéder à ma formation
            </a>
          </td>
        </tr>

        <!-- Footer -->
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
</html>`,
  })
}

export async function addToContactList(
  email: string,
  name: string,
  listId: number
): Promise<void> {
  const client = createBrevoClient()
  const [firstName, ...rest] = name.split(' ')
  const lastName = rest.join(' ') || undefined

  // Crée ou met à jour le contact, puis l'ajoute à la liste
  await client.contacts.createContact({
    email,
    attributes: {
      FIRSTNAME: firstName,
      ...(lastName ? { LASTNAME: lastName } : {}),
    },
    listIds: [listId],
    updateEnabled: true,
  })
}
