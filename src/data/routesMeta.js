import { blogPosts } from './blogPosts.js'

export const SITE_URL = 'https://movexlabs.com'

export const staticRoutesMeta = [
  {
    path: '/',
    title: 'Finish Your AI App Prototype | React Native Studio – MoveXLabs',
    description:
      'Stuck at 80% with a Cursor, Lovable or Bolt prototype? We ship native iOS & Android apps to the App Store in 4–8 weeks. Fixed price, 100% code ownership.',
    changefreq: 'weekly',
    priority: '1.0'
  },
  {
    path: '/finish-ai-prototype',
    title: 'Finish Your Cursor, Lovable or Bolt App Prototype | MoveXLabs',
    description:
      'Turn an 80% AI-generated mobile prototype from Cursor, Lovable, or Bolt into a production iOS & Android app. Fixed $3,900 scope, shipped in 2–3 weeks.',
    changefreq: 'weekly',
    priority: '0.9'
  },
  {
    path: '/react-native-development',
    title: 'React Native App Development Studio | iOS & Android – MoveXLabs',
    description:
      'Senior React Native & Expo EAS mobile app development studio building 60fps native iOS and Android apps with Swift, Kotlin, Supabase, and RevenueCat.',
    changefreq: 'weekly',
    priority: '0.9'
  },
  {
    path: '/work/soquit',
    title: 'SoQuit Case Study — Offline-First Android Habit App | MoveXLabs',
    description:
      'How MoveXLabs engineered SoQuit, our in-house offline-first Android habit companion with SQLite storage, 60fps Reanimated UI, and zero ad trackers.',
    changefreq: 'monthly',
    priority: '0.8'
  },
  {
    path: '/pricing',
    title: 'Mobile App Development Pricing & Fixed Scopes | MoveXLabs',
    description:
      'Transparent fixed pricing for iOS and Android app development: $3,900 AI Prototype Finish, $6,500 MVP Package, and $15,900 Full Production Build.',
    changefreq: 'weekly',
    priority: '0.9'
  },
  {
    path: '/apps',
    title: 'Apps & Architecture — MoveXLabs Mobile App Studio',
    description:
      'Explore SoQuit (our live Android product) alongside the production iOS and Android mobile architectures MoveXLabs uses to ship founder launches.',
    changefreq: 'monthly',
    priority: '0.8'
  },
  {
    path: '/about',
    title: 'About MoveXLabs — Independent iOS & Android Mobile App Studio',
    description:
      'Senior mobile engineering studio based in India partnering async and live with US and EU founders on fixed-price React Native, iOS, and Android builds.',
    changefreq: 'monthly',
    priority: '0.8'
  },
  {
    path: '/blog',
    title: 'Journal — MoveXLabs Mobile Engineering Notes',
    description:
      'Practical engineering notes from shipping SoQuit and client React Native apps: Expo EAS, 60fps Reanimated motion, Supabase vs Convex, and RevenueCat.',
    changefreq: 'weekly',
    priority: '0.8'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — MoveXLabs',
    description:
      'How MoveXLabs and SoQuit handle user data with minimal collection, local storage, and zero cross-app tracking.',
    changefreq: 'yearly',
    priority: '0.4'
  },
  {
    path: '/terms',
    title: 'Terms of Service — MoveXLabs',
    description:
      'Terms of Service governing MoveXLabs consumer apps and fixed-scope client mobile engineering engagements.',
    changefreq: 'yearly',
    priority: '0.4'
  },
  {
    path: '/delete-account',
    title: 'Delete Account — SoQuit & MoveXLabs',
    description:
      'Step-by-step instructions for permanently deleting your SoQuit account and associated local or cloud data.',
    changefreq: 'yearly',
    priority: '0.4'
  }
]

export const allRoutesMeta = [
  ...staticRoutesMeta,
  ...blogPosts.map((post) => ({
    path: `/blog/${post.id}`,
    title: `${post.title} — MoveXLabs Journal`,
    description: post.excerpt,
    changefreq: 'monthly',
    priority: '0.7'
  }))
]

export function getMetaForPath(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return (
    allRoutesMeta.find((r) => r.path === clean) || {
      path: clean,
      title: 'Finish Your AI App Prototype | React Native Studio – MoveXLabs',
      description:
        'Stuck at 80% with a Cursor, Lovable or Bolt prototype? We ship native iOS & Android apps to the App Store in 4–8 weeks. Fixed price, 100% code ownership.',
      changefreq: 'monthly',
      priority: '0.5'
    }
  )
}
