// Central studio contact, social profile links, and optional form/calendar integration endpoints.
// Add your Formspree/Web3Forms endpoint or Cal.com link anytime—zero UI edits needed.

export const studioConfig = {
  email: 'mail@movexlabs.com',
  formEndpoint: '/api/contact', // Vercel serverless endpoint (gracefully falls back to Gmail/Outlook/Copy if env vars aren't set yet)
  bookingUrl: '', // e.g. 'https://cal.com/movexlabs/15min'
  xUrl: 'https://x.com/movexlabs',
  githubUrl: 'https://github.com/movexlabs',
  linkedinUrl: 'https://www.linkedin.com/company/movexlabs/',
  playStoreSoquitUrl:
    'https://play.google.com/store/apps/details?id=com.movexlabs.soquit&pcampaignid=web_share',
  locationNote: 'Based in India · Async-first via Slack & Loom with daily US/EU overlap'
}
