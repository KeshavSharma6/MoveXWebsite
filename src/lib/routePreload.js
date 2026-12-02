// Maps initial URL pathnames to their lazy page loader so hydrateRoot runs cleanly
// after ONLY the active route chunk finishes downloading (no other routes loaded eagerly).

export function preloadRouteForPath(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  if (clean === '/') return Promise.resolve()
  if (clean === '/finish-ai-prototype') return import('../pages/FinishAiPrototype')
  if (clean === '/react-native-development') return import('../pages/ReactNativeDevelopment')
  if (clean === '/work/soquit' || clean === '/work/requit') return import('../pages/WorkSoquit')
  if (clean === '/pricing') return import('../pages/Pricing')
  if (clean === '/apps') return import('../pages/Apps')
  if (clean === '/about') return import('../pages/About')
  if (clean === '/blog' || clean.startsWith('/blog/')) return import('../pages/Blog')
  if (clean === '/privacy') return import('../pages/PrivacyPolicy')
  if (clean === '/terms') return import('../pages/Terms')
  if (clean === '/delete-account') return import('../pages/DeleteAccount')
  return import('../pages/NotFound')
}
