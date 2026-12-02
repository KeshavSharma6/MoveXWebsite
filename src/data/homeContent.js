// Shared studio content arrays reused across the homepage and dedicated landing routes.

export const manifestoText =
  'Most agencies learn mobile on your budget. We built and shipped our own consumer apps first—so when you bring a stuck AI prototype or a clean sketch, you talk directly to the studio writing every line.'

export const studioCommitments = [
  {
    num: '01',
    title: 'Talk directly to the builders',
    body: 'No account managers translating feedback. You sit in Slack with the designer and mobile engineer writing your screens.'
  },
  {
    num: '02',
    title: 'Friday builds on your phone',
    body: 'Status decks hide slow UX. Every Friday ends with a signed TestFlight and Android build installed on your device.'
  },
  {
    num: '03',
    title: 'Fixed scope, your GitHub',
    body: 'Agreed deliverables and timeline before day one. We commit straight to your GitHub and cloud accounts.'
  }
]

export const stackRows = [
  {
    num: '01',
    area: 'Frontend & Motion',
    tools: 'React Native · Expo EAS · Reanimated · Rive',
    note: 'One native-compiled codebase delivering 60fps gestures, over-the-air hotfixes, and deterministic Friday TestFlight builds.'
  },
  {
    num: '02',
    area: 'Native Bridges',
    tools: 'Swift · Kotlin',
    note: 'Custom native modules whenever Bluetooth hardware, widgets, or OS-level media APIs need direct metal access.'
  },
  {
    num: '03',
    area: 'Cloud & Auth',
    tools: 'Supabase · Convex',
    note: 'Production Postgres with tested Row-Level Security, OAuth sign-in, or typed reactive queries built for real users.'
  },
  {
    num: '04',
    area: 'Paywalls & Telemetry',
    tools: 'RevenueCat · PostHog · Figma',
    note: 'StoreKit 2 subscription validation, clean funnel telemetry, and production component libraries built to scale.'
  }
]

export const processStepSpecs = [
  {
    id: 'compass',
    num: '01',
    timing: 'Week 1',
    title: 'Scope & Fixed Quote',
    items: ['Screen & API blueprint', 'Locked fixed fee & launch date', 'Private Slack & GitHub setup']
  },
  {
    id: 'pen',
    num: '02',
    timing: 'Weeks 2–3',
    title: 'Design & Prototype',
    items: ['Mobile thumb-zone flows', 'High-contrast Figma system', 'Interactive hardware check']
  },
  {
    id: 'code',
    num: '03',
    timing: 'Weeks 4–6',
    title: 'Build & Friday Drops',
    items: ['Weekly TestFlight & APK builds', 'Supabase / Convex + RevenueCat', 'Daily async engineering notes']
  },
  {
    id: 'rocket',
    num: '04',
    timing: 'Week 7+',
    title: 'Store Launch & Handoff',
    items: ['App Store & Play submission', 'Rejection fixes covered at $0', 'Full repo handoff + care']
  }
]

export const tiers = [
  {
    id: 'vibe',
    name: 'Vibe-Code Finish',
    price: '$3,900',
    timeline: '2–3 weeks',
    desc: 'Refactor, harden, and ship an AI-built prototype.',
    features: [
      'Codebase audit & state cleanup',
      'Fix navigation & memory leaks',
      'Real Supabase / Convex auth & DB',
      '60fps touch & keyboard polish',
      'App Store & Play submission',
      '14 days post-launch support'
    ],
    cta: 'Finish my AI prototype',
    featured: false
  },
  {
    id: 'mvp',
    name: 'MVP Package',
    price: '$6,500',
    timeline: '4 weeks',
    desc: 'Single-platform iOS or Android launch from scratch.',
    features: [
      'iOS or Android store release',
      'Up to 6 bespoke mobile screens',
      'User auth & cloud Postgres DB',
      'Weekly Friday TestFlight drops',
      'Store submission & 14-day care'
    ],
    cta: 'Scope an MVP build',
    featured: false
  },
  {
    id: 'full',
    name: 'Full Production Build',
    price: '$15,900',
    timeline: '6–8 weeks',
    desc: 'Cross-platform iOS & Android release engineered for growth.',
    features: [
      'iOS & Android from one codebase',
      'Custom design system & 60fps motion',
      'Complete cloud backend & edge functions',
      'RevenueCat subscriptions & paywalls',
      'PostHog analytics & crash signals',
      '60 days post-launch support'
    ],
    cta: 'Start full production',
    featured: true
  },
  {
    id: 'custom',
    name: 'Custom & Retainer',
    price: 'Custom',
    timeline: 'Ongoing sprints',
    desc: 'Complex native hardware, BLE, or dedicated sprint velocity.',
    features: [
      'Multi-phase product roadmap',
      'Custom Swift / Kotlin bridges',
      'Weekly sprint shipping cadence',
      'Direct commits to your main repo',
      'Priority support & SLA response'
    ],
    cta: 'Scope custom build',
    featured: false
  }
]
