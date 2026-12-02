// Vercel Serverless Function: POST /api/contact
// Configure ONE of these in Vercel Project Settings -> Environment Variables:
//   - RESEND_API_KEY (+ optional CONTACT_FROM_EMAIL, defaults to onboarding@resend.dev)
//   - WEB3FORMS_ACCESS_KEY
// Target recipient defaults to CONTACT_TO_EMAIL or mail@movexlabs.com.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' })
    }
  }

  const name = String(body?.name || '').trim().slice(0, 120)
  const email = String(body?.email || '').trim().slice(0, 180)
  const track = String(body?.track || 'Not specified').trim().slice(0, 120)
  const platform = String(body?.platform || 'iOS & Android').trim().slice(0, 80)
  const summary = String(body?.summary || '').trim().slice(0, 3000)

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Valid reply email is required.' })
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'mail@movexlabs.com'
  const subject = `Project Inquiry — ${track} (${platform})`
  const plainText = [
    `New MoveXLabs project brief`,
    ``,
    `Name: ${name || 'Not provided'}`,
    `Reply Email: ${email}`,
    `Track: ${track}`,
    `Platform: ${platform}`,
    ``,
    `Project Summary:`,
    summary || 'No summary provided.'
  ].join('\n')

  try {
    if (process.env.RESEND_API_KEY) {
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'MoveXLabs <onboarding@resend.dev>'
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: plainText
        })
      })

      if (!resendRes.ok) {
        const errText = await resendRes.text()
        console.error('Resend error:', errText)
        return res.status(502).json({ ok: false, fallback: true, error: 'Mail provider error' })
      }

      return res.status(200).json({ ok: true, provider: 'resend' })
    }

    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: name || email,
          replyto: email,
          message: plainText
        })
      })

      if (!w3Res.ok) {
        return res.status(502).json({ ok: false, fallback: true, error: 'Form relay error' })
      }

      return res.status(200).json({ ok: true, provider: 'web3forms' })
    }

    // No server mail key configured yet — tell client to show instant Gmail/Outlook/Copy fallback
    return res.status(503).json({
      ok: false,
      fallback: true,
      error: 'Email delivery env var not configured on Vercel yet.'
    })
  } catch (err) {
    console.error('Contact API error:', err)
    return res.status(500).json({ ok: false, fallback: true, error: 'Unexpected server error' })
  }
}
