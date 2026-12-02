import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import GlobalEffects from './components/GlobalEffects'
import RouteMeta from './components/RouteMeta'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

const LazyApps = lazy(() => import('./pages/Apps'))
const LazyBlog = lazy(() => import('./pages/Blog'))
const LazyAbout = lazy(() => import('./pages/About'))
const LazyPrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const LazyTerms = lazy(() => import('./pages/Terms'))
const LazyDeleteAccount = lazy(() =>
  import('./pages/DeleteAccount').then((m) => ({ default: m.DeleteAccount }))
)
const LazyFinishAiPrototype = lazy(() => import('./pages/FinishAiPrototype'))
const LazyReactNativeDevelopment = lazy(() => import('./pages/ReactNativeDevelopment'))
const LazyWorkSoquit = lazy(() => import('./pages/WorkSoquit'))
const LazyPricing = lazy(() => import('./pages/Pricing'))
const LazyNotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
)

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined') return

    if (hash) {
      const targetId = hash.slice(1)
      let observer = null
      let fallbackTimer = null

      const performScroll = (el) => {
        const lenis = window.__movexLenis
        if (lenis) {
          lenis.scrollTo(el, { offset: -104, duration: 0.9 })
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }

      const tryScroll = () => {
        const el = document.getElementById(targetId)
        if (!el) return false
        performScroll(el)
        return true
      }

      if (!tryScroll()) {
        observer = new MutationObserver(() => {
          if (tryScroll()) {
            observer?.disconnect()
            observer = null
            if (fallbackTimer) clearTimeout(fallbackTimer)
          }
        })
        observer.observe(document.body, { childList: true, subtree: true })
        fallbackTimer = setTimeout(() => {
          observer?.disconnect()
          observer = null
        }, 3000)
      }

      return () => {
        observer?.disconnect()
        if (fallbackTimer) clearTimeout(fallbackTimer)
      }
    }

    const lenis = window.__movexLenis
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return <div className="min-h-screen bg-black" aria-busy="true" />
}

export default function App({ ssrRouteElements = null }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-black focus:font-semibold focus:text-sm"
      >
        Skip to content
      </a>
      <RouteMeta />
      <GlobalEffects />
      <ScrollManager />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home ssrBelowFold={ssrRouteElements?.belowFold ?? null} />} />
            <Route path="/finish-ai-prototype" element={ssrRouteElements?.finishAi ?? <LazyFinishAiPrototype />} />
            <Route path="/react-native-development" element={ssrRouteElements?.reactNative ?? <LazyReactNativeDevelopment />} />
            <Route path="/work/soquit" element={ssrRouteElements?.workSoquit ?? <LazyWorkSoquit />} />
            <Route path="/work/requit" element={<Navigate to="/work/soquit" replace />} />
            <Route path="/pricing" element={ssrRouteElements?.pricing ?? <LazyPricing />} />
            <Route path="/apps" element={ssrRouteElements?.apps ?? <LazyApps />} />
            <Route path="/blog" element={ssrRouteElements?.blog ?? <LazyBlog />} />
            <Route path="/blog/:slug" element={ssrRouteElements?.blog ?? <LazyBlog />} />
            <Route path="/about" element={ssrRouteElements?.about ?? <LazyAbout />} />
            <Route path="/privacy" element={ssrRouteElements?.privacy ?? <LazyPrivacyPolicy />} />
            <Route path="/terms" element={ssrRouteElements?.terms ?? <LazyTerms />} />
            <Route path="/delete-account" element={ssrRouteElements?.deleteAccount ?? <LazyDeleteAccount />} />
            <Route path="*" element={ssrRouteElements?.notFound ?? <LazyNotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
