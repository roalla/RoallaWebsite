import { NextRequest, NextResponse } from 'next/server'
import {
  INQUIRY_EMAIL_CUSTOMER_NOTE,
  INQUIRY_EMAIL_INTERNAL_NOTE,
  inquiryEmailButton,
  inquiryEmailParagraph,
  inquiryEmailPlainFooter,
  renderInquiryEmail,
} from '@/lib/inquiry-email'
import { hubMailConfigured, sendHubMail } from '@/lib/roalla-auth/hub-mail'
import { CONTACT } from '@/lib/site'

export const runtime = 'nodejs'

type ActionItem = { priority?: string; title?: string; why?: string }
type TileItem = { title?: string; detail?: string; tone?: string }

type Body = {
  name?: string
  email?: string
  phone?: string
  website?: string
  locale?: string
  sourcePage?: string
  lead?: string
  recommendationTitle?: string
  recommendationBody?: string
  findingText?: string
  actions?: ActionItem[]
  tiles?: TileItem[]
  websiteHoney?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const clean = (value: unknown, max = 240) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Body
    // Honeypot — bots often fill a "website" trap field.
    if (clean(body.websiteHoney)) {
      return NextResponse.json({ success: true, emailSent: false })
    }

    const locale = body.locale === 'fr' ? 'fr' : 'en'
    const name = clean(body.name, 120)
    const email = clean(body.email, 180).toLowerCase()
    const phone = clean(body.phone, 40)
    const website = clean(body.website, 500)
    const sourcePage = clean(body.sourcePage, 500)
    const lead = clean(body.lead, 1000)
    const recommendationTitle = clean(body.recommendationTitle, 240)
    const recommendationBody = clean(body.recommendationBody, 1200)
    const findingText = clean(body.findingText, 1200)
    const actions = Array.isArray(body.actions) ? body.actions.slice(0, 6) : []
    const tiles = Array.isArray(body.tiles) ? body.tiles.slice(0, 8) : []

    if (!name || !emailPattern.test(email) || !website) {
      return NextResponse.json(
        {
          error:
            locale === 'fr'
              ? 'Veuillez indiquer un nom, un courriel valide et le site vérifié.'
              : 'Please provide a name, a valid email, and the checked website.',
        },
        { status: 400 },
      )
    }

    const reference = `DPR-${Date.now()}`
    const submittedAt = new Date().toLocaleString('en-CA', {
      timeZone: 'America/Toronto',
      dateStyle: 'medium',
      timeStyle: 'short',
    })
    const contactPath = `${locale === 'fr' ? '/fr' : '/en'}/contact?intent=visibility&review=results&website=${encodeURIComponent(website)}&from_page=${encodeURIComponent(sourcePage || '/tools/digital-presence-snapshot')}&goal=${encodeURIComponent(recommendationTitle || 'Digital presence results review')}&conversion_source=digital_presence_report`
    const contactUrl = `https://www.roalla.com${contactPath}`

    const actionLines = actions
      .map((item, index) => {
        const title = clean(item.title, 200)
        if (!title) return ''
        const priority = clean(item.priority, 40) || 'next'
        const why = clean(item.why, 400)
        return `${index + 1}. [${priority}] ${title}${why ? ` — ${why}` : ''}`
      })
      .filter(Boolean)

    const tileLines = tiles
      .map((tile) => {
        const title = clean(tile.title, 120)
        const detail = clean(tile.detail, 240)
        return title ? `• ${title}: ${detail}` : ''
      })
      .filter(Boolean)

    let emailSent = false
    if (hubMailConfigured()) {
      const french = locale === 'fr'
      const internalText = [
        'New ROALLA digital presence action plan request',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Website: ${website}`,
        `Source: ${sourcePage || 'Not provided'}`,
        `Submitted: ${submittedAt}`,
        `Reference: ${reference}`,
        '',
        `Finding: ${findingText || 'n/a'}`,
        `Recommendation: ${recommendationTitle}`,
        recommendationBody,
        '',
        'Scoreboard:',
        ...tileLines,
        '',
        'Priorities:',
        ...actionLines,
        inquiryEmailPlainFooter(INQUIRY_EMAIL_INTERNAL_NOTE),
      ].join('\n')

      const internalHtml = renderInquiryEmail({
        title: `Digital presence report — ${website}`,
        preheader: `${name} unlocked a digital presence action plan.`,
        eyebrow: 'Digital Presence lead',
        headline: 'Action plan unlocked',
        bodyHtml: `${inquiryEmailParagraph(`<strong>${escape(name)}</strong> requested the branded action plan for <strong>${escape(website)}</strong>.`)}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;border-collapse:collapse;">
            ${[
              ['Email', email],
              ['Phone', phone || 'Not provided'],
              ['Recommendation', recommendationTitle || 'n/a'],
              ['Source page', sourcePage || 'Not provided'],
              ['Reference', reference],
            ]
              .map(
                ([label, value]) =>
                  `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">${escape(label)}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escape(value)}</td></tr>`,
              )
              .join('')}
          </table>
          ${inquiryEmailParagraph(escape(findingText || lead || ''))}
          ${inquiryEmailButton(contactUrl, 'Open review inquiry')}`,
        footerNote: INQUIRY_EMAIL_INTERNAL_NOTE,
      })

      const prioritiesHtml = actionLines.length
        ? `<ol style="margin:0 0 16px;padding-left:20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">${actions
            .slice(0, 5)
            .map((item) => {
              const title = clean(item.title, 200)
              if (!title) return ''
              const why = clean(item.why, 400)
              return `<li style="margin:0 0 10px;"><strong>${escape(title)}</strong>${why ? `<br/><span style="color:#64748b;">${escape(why)}</span>` : ''}</li>`
            })
            .join('')}</ol>`
        : inquiryEmailParagraph(
            french
              ? 'Aucun écart prioritaire automatique n’est ressorti. Conservez le suivi et revenez après vos prochaines mises à jour.'
              : 'No automated priority gaps stood out. Keep monitoring and re-check after your next updates.',
          )

      const scoreboardHtml = tileLines.length
        ? `<ul style="margin:0 0 16px;padding-left:20px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#475569;">${tiles
            .slice(0, 6)
            .map((tile) => {
              const title = clean(tile.title, 120)
              const detail = clean(tile.detail, 240)
              return title ? `<li style="margin:0 0 6px;"><strong>${escape(title)}</strong> — ${escape(detail)}</li>` : ''
            })
            .join('')}</ul>`
        : ''

      const userBody = french
        ? `${inquiryEmailParagraph(`Bonjour ${escape(name.split(' ')[0] || name)},`)}${inquiryEmailParagraph(`Voici votre plan d’action ROALLA pour <strong>${escape(website)}</strong>.`)}${inquiryEmailParagraph(`<strong>${escape(recommendationTitle || 'Prochaine étape')}</strong><br/>${escape(recommendationBody || lead)}`)}${scoreboardHtml}${inquiryEmailParagraph('<strong>Priorités</strong>')}${prioritiesHtml}${inquiryEmailButton(contactUrl, 'Réserver une revue de 15 minutes')}${inquiryEmailParagraph('Répondez à ce courriel si vous souhaitez discuter du contexte avec ROALLA.')}`
        : `${inquiryEmailParagraph(`Hi ${escape(name.split(' ')[0] || name)},`)}${inquiryEmailParagraph(`Here is your ROALLA action plan for <strong>${escape(website)}</strong>.`)}${inquiryEmailParagraph(`<strong>${escape(recommendationTitle || 'Next move')}</strong><br/>${escape(recommendationBody || lead)}`)}${scoreboardHtml}${inquiryEmailParagraph('<strong>Priorities</strong>')}${prioritiesHtml}${inquiryEmailButton(contactUrl, 'Book a 15-minute results review')}${inquiryEmailParagraph('Reply to this email if you would like to discuss your context with ROALLA.')}`

      try {
        const internalResult = await sendHubMail({
          to: CONTACT.email,
          replyTo: email,
          subject: `Digital presence report — ${website}`,
          text: internalText,
          html: internalHtml,
        })
        if (!internalResult.ok) throw new Error(internalResult.error)

        const userResult = await sendHubMail({
          to: email,
          replyTo: CONTACT.email,
          subject: french
            ? `Votre plan d’action ROALLA : ${website}`
            : `Your ROALLA action plan: ${website}`,
          text: [
            french ? `Bonjour ${name},` : `Hi ${name},`,
            '',
            french ? `Plan d’action pour ${website}` : `Action plan for ${website}`,
            recommendationTitle,
            recommendationBody || lead,
            '',
            ...tileLines,
            '',
            ...actionLines,
            '',
            contactUrl,
            inquiryEmailPlainFooter(INQUIRY_EMAIL_CUSTOMER_NOTE),
          ].join('\n'),
          html: renderInquiryEmail({
            title: french ? 'Votre plan d’action ROALLA' : 'Your ROALLA action plan',
            preheader: french ? 'Votre plan priorisé est prêt.' : 'Your prioritized plan is ready.',
            eyebrow: 'ROALLA Digital Presence',
            headline: french ? 'Votre plan est prêt' : 'Your plan is ready',
            bodyHtml: userBody,
            footerNote: INQUIRY_EMAIL_CUSTOMER_NOTE,
          }),
        })
        if (!userResult.ok) throw new Error(userResult.error)
        emailSent = true
      } catch (mailError) {
        console.error('Digital presence report email failed', mailError)
      }
    } else {
      console.info('Digital presence report received with mail disabled', {
        website,
        email,
        reference,
      })
    }

    return NextResponse.json({ success: true, reference, emailSent })
  } catch (error) {
    console.error('Digital presence report failed', error)
    return NextResponse.json(
      { error: 'Unable to send the report right now. Please email sales@roalla.com.' },
      { status: 503 },
    )
  }
}
