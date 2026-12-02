export const blogPosts = [
  {
    id: 'expo-eas-pipelines',
    cat: 'Engineering',
    date: 'Jul 2026',
    read: '6 min read',
    featured: true,
    title: 'Why we standardize on Expo EAS for client launches',
    excerpt:
      'How managed native builds, over-the-air updates, and deterministic signing let our small team deliver testable Friday builds without sacrificing Swift or Kotlin access.',
    body: [
      'When founders think about cross-platform mobile, they worry about two opposite failures: getting trapped in webview sluggishness, or losing days fighting broken Xcode provisioning profiles.',
      'Expo with EAS gives us the exact middle path we want in production. Every Friday, our automated CI builds signed TestFlight and Android internal test artifacts directly from main, while CNG keeps custom Swift and Kotlin bridges predictable across SDK upgrades.',
      'And once an app is live, small copy fixes or state patches can ship cleanly via EAS Updates while major binary upgrades go through Apple and Google review on schedule.'
    ]
  },
  {
    id: 'reanimated-60fps-feel',
    cat: 'Motion',
    date: 'Jun 2026',
    read: '5 min read',
    featured: false,
    title: 'Keeping React Native interactions locked at 60fps',
    excerpt:
      'Why moving gesture physics onto the UI thread with Reanimated separates apps people trust from prototypes that feel slightly off.',
    body: [
      'Most AI-generated mobile prototypes animate properties on the JavaScript thread. In a short demo it looks fine—until a user scrolls a real list while dismissing a bottom sheet.',
      'On SoQuit and every client app we ship, gestures run directly on the UI worklet thread via Reanimated, lists run through FlashList with fixed item heights, and haptic feedback triggers at the exact physical threshold of the gesture.'
    ]
  },
  {
    id: 'supabase-vs-convex',
    cat: 'Backend',
    date: 'May 2026',
    read: '7 min read',
    featured: false,
    title: 'Supabase vs Convex for mobile MVPs',
    excerpt:
      'When relational SQL and Row-Level Security win, and when end-to-end typed reactive queries cut development time in half.',
    body: [
      'We build with both daily. If your mobile product models relational records, complex reporting, or needs standard Postgres portability from day one, Supabase is hard to beat—provided Row-Level Security policies are tested from the start.',
      'When a mobile product centers on live collaborative state, instant feeds, or rapid AI prototype completion, Convex eliminates entire layers of client cache invalidation.'
    ]
  },
  {
    id: 'revenuecat-paywalls',
    cat: 'Monetization',
    date: 'Apr 2026',
    read: '5 min read',
    featured: false,
    title: 'Shipping clean RevenueCat paywalls without review surprises',
    excerpt:
      'Receipt validation, restore-purchase compliance, and testing StoreKit sandbox edge cases before App Review ever sees your build.',
    body: [
      'App Store rejections on initial subscription launches almost always come down to missing Restore Purchases links, unclear renewal copy, or unlinked StoreKit product IDs.',
      'By pairing RevenueCat entitlement hooks with a clear pre-submission checklist—including real TestFlight sandbox purchase verification—we make monetization boring and reliable on launch day.'
    ]
  }
]

export const blogCategories = ['All', 'Engineering', 'Motion', 'Backend', 'Monetization']
