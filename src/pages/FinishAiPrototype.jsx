import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Terminal } from 'lucide-react'

const stallPoints = [
  {
    num: '01',
    title: 'Brittle AI state & broken navigation',
    detail:
      'Cursor, Lovable, and Bolt prototypes often duplicate hooks, drop route params on back navigation, or stall on nested tabs when moved onto real mobile hardware.'
  },
  {
    num: '02',
    title: 'Missing real auth, database & offline state',
    detail:
      'Mock arrays and client-exposed API keys need clean Supabase RLS or Convex schemas, persistent Apple/Google OAuth sessions, and resilient offline caching.'
  },
  {
    num: '03',
    title: 'App Store & Play Store compliance blockers',
    detail:
      'Keyboard overlaps, privacy manifests, restore-purchases buttons, and mandatory delete-account flows must work properly to clear Apple and Google review.'
  }
]

const rescueDeliverables = [
  'Full codebase audit in your existing GitHub repository',
  'Refactor routes, state, and lists onto Expo Router & 60fps Reanimated',
  'Production Supabase or Convex backend, auth, and RevenueCat billing',
  'Weekly TestFlight and signed Android APK builds every Friday',
  'Submission to Apple App Store and Google Play with $0 rejection fix coverage'
]

export default function FinishAiPrototype() {
  return (
    <div className="bg-black text-white pt-32 sm:pt-36">
      <section className="px-6 pb-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono-tech text-white/55 hover:text-accent mb-8 transition-colors"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to MoveXLabs studio
          </Link>

          <h1
            className="display font-semibold text-white leading-[1.03] tracking-[-0.035em]"
            style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.3rem)' }}
          >
            Finish your Cursor, Lovable or Bolt app{' '}
            <span className="text-accent">and ship it live.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mt-6 leading-relaxed">
            AI builders get your mobile idea to an interactive 80% demo fast. MoveXLabs is an independent mobile app development studio that steps in to engineer the stubborn 20%—native stability, production cloud data, and App Store approval in 2–3 weeks at a fixed $3,900 scope.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link to="/?track=vibe#studio-brief-builder" className="btn-primary-amber px-6 py-3 rounded-xl text-sm">
              Finish my AI prototype
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/pricing" className="btn-secondary-black px-6 py-3 rounded-xl text-sm">
              See fixed pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="display text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Why 80% AI prototypes get stuck before launch
            </h2>
            <p className="text-sm sm:text-base text-white/60 mt-3 max-w-2xl">
              Instead of prompting in circles, our engineers audit your repo directly inside your GitHub organization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stallPoints.map((item) => (
              <div key={item.num} className="rounded-2xl border border-white/12 bg-black p-6">
                <span className="font-mono-tech text-xs text-accent">{item.num}</span>
                <h3 className="text-lg font-semibold text-white mt-3 mb-2">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="display text-3xl sm:text-4xl font-semibold text-white leading-tight mb-4">
              What gets delivered in 2–3 weeks
            </h2>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-6">
              You keep 100% ownership of your codebase, Figma assets, and cloud infrastructure from day one.
            </p>
            <ul className="space-y-3">
              {rescueDeliverables.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-white/80">
                  <Check size={15} className="text-accent shrink-0 mt-1" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            {/* TODO: Replace this scaffold block with real approved before/after rescue walkthroughs or screenshots */}
            <div className="rounded-2xl border border-dashed border-white/20 bg-black p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-accent mb-3">
                <Terminal size={14} aria-hidden="true" />
                <span>TODO · Prototype Rescue Case Notes</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Add verified repo rescue highlights
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mb-5">
                Replace this section with short architectural notes or Loom links showing real Cursor, Lovable, or Bolt prototypes MoveXLabs refactored into App Store releases.
              </p>
              <Link
                to="/react-native-development"
                className="font-mono-tech text-xs text-accent hover:text-white transition-colors"
              >
                Explore React Native engineering stack →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-spotlight py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-4">
            Send us your stuck repo for a 24-hour audit.
          </h2>
          <p className="text-sm sm:text-base text-white/65 mb-8">
            Fixed $3,900 finish track · Weekly TestFlight builds · Zero hourly billing surprises.
          </p>
          <Link to="/?track=vibe#studio-brief-builder" className="btn-primary-amber px-7 py-3.5 rounded-xl text-sm">
            Start project brief
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
