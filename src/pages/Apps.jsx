import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Layers, ShieldCheck, Smartphone, Terminal } from 'lucide-react'
import { MobileWidget } from '../components/MobileWidget'
import { soquitMediaSlot } from '../data/showcaseMedia'
import { studioApps } from '../data/studioApps'
import { studioConfig } from '../data/studioConfig'
import { loadGsap, setupRevealBatch } from '../lib/motion'

const soquitCapabilities = [
  'Day-by-day sobriety counter with calm visual ring',
  'Offline-first craving log with time-of-day patterns',
  'Real-time money saved & cigarettes skipped math',
  'Physiological health recovery timeline',
  'Zero ads, zero behavioral tracking, no dark patterns',
  'Local SQLite storage—no mandatory account wall'
]

const studioBlueprints = [
  {
    code: 'ARCH · 01',
    Icon: Terminal,
    title: 'AI Prototype → Production App',
    desc: 'Built for founders who generated screens in Cursor, Bolt, or v0 and hit the 80% wall. We refactor navigation, wire auth + database, and clear store review.',
    stack: ['Expo Router', 'Supabase RLS', 'StoreKit 2', '2–3 Weeks']
  },
  {
    code: 'ARCH · 02',
    Icon: Smartphone,
    title: 'Consumer Habit & Wellness MVP',
    desc: 'High-retention mobile experiences engineered for daily return—60fps Reanimated feedback, offline resilience, haptic polish, and calm telemetry.',
    stack: ['React Native', 'Reanimated', 'Local SQLite', '4 Weeks']
  },
  {
    code: 'ARCH · 03',
    Icon: Layers,
    title: 'Cross-Platform Growth Build',
    desc: 'Full iOS and Android production apps built from one shared codebase with RevenueCat paywalls, PostHog funnels, and automated Friday TestFlight drops.',
    stack: ['iOS + Android', 'Convex / Supabase', 'RevenueCat', '6–8 Weeks']
  }
]

export default function Apps() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let cancelled = false
    let revertFn = () => {}

    const run = async () => {
      const motion = await loadGsap()
      if (cancelled || !motion) return
      const { gsap, ScrollTrigger } = motion
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.apps-hero-anim', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform,opacity'
        })
        setupRevealBatch(gsap, ScrollTrigger, '[data-apps-item]')
      }, rootRef)
      revertFn = () => mm.revert()
    }

    run()
    return () => {
      cancelled = true
      revertFn()
    }
  }, [])

  return (
    <div ref={rootRef} className="bg-black text-white pt-32 sm:pt-36">
      {/* HERO */}
      <section className="px-6 pb-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1
              className="apps-hero-anim display font-semibold text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
            >
              Software we ship, maintain, and{' '}
              <span className="text-accent">stand behind.</span>
            </h1>
            <p className="apps-hero-anim text-base sm:text-lg text-white/65 mt-6 leading-relaxed max-w-2xl">
              Every mobile principle we use for founders was tested on our own releases first. No abandonware, no screenshot mockups pretending to be shipped products.
            </p>
          </div>
        </div>
      </section>

      {/* FLAGSHIP LIVE PRODUCT: SOQUIT */}
      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-white/14 bg-black p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src="/soquit-logo.webp"
                    alt="SoQuit app icon showing pixel-art golden lock and eye mark"
                    width="60"
                    height="60"
                    loading="lazy"
                    decoding="async"
                    className="w-15 h-15 rounded-2xl object-cover"
                  />
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h2 className="display text-3xl font-semibold text-white">SoQuit</h2>
                      <span className="font-mono-tech text-xs text-accent">
                        Live · v2.1
                      </span>
                    </div>
                    <p className="font-mono-tech text-xs text-white/45 mt-1">
                      Health &amp; Habit Companion · Android
                    </p>
                  </div>
                </div>

                <p className="text-base text-white/80 font-medium mb-3">
                  Quit smoking, one day at a time.
                </p>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  SoQuit helps users track smoke-free streaks, understand craving patterns by hour of day, and watch real health and financial milestones add up—without guilt mechanics, account walls, or ad trackers.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {soquitCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/70">
                      <Check size={14} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={studioConfig.playStoreSoquitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-amber px-6 py-3 rounded-xl text-sm"
                  >
                    Get on Google Play
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link to="/work/soquit" className="btn-secondary-black px-5 py-3 rounded-xl text-sm">
                    Read case study
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-[290px]">
                  <MobileWidget item={soquitMediaSlot} featured />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL 4 IN-HOUSE STUDIO APPS */}
      <section id="portfolio" className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <h2
              className="display font-bold text-white leading-[1.05]"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)' }}
            >
              Our <span className="text-accent">4 studio apps.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/65 mt-3 leading-relaxed">
              Every app we ship in-house sharpens our design, store compliance, and offline architecture for client builds.
            </p>
          </div>

          <div data-apps-reveal className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studioApps.map((app) => (
              <div
                key={app.id}
                data-apps-item
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-black border ${
                  app.isPlaceholder ? 'border-dashed border-white/18' : 'border-white/14'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      {app.icon ? (
                        <img
                          src={app.icon}
                          alt={app.iconAlt}
                          width="48"
                          height="48"
                          loading="lazy"
                          decoding="async"
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl border border-white/15 bg-white/[0.02] flex items-center justify-center font-mono-tech text-xs text-accent shrink-0">
                          {app.slot}
                        </div>
                      )}
                      <div>
                        <h3 className="text-xl font-semibold text-white">{app.name}</h3>
                        <p className="font-mono-tech text-xs text-white/50 mt-0.5">
                          {app.platform}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech text-xs text-accent shrink-0">
                      {app.status}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-white/85 mb-2">{app.tagline}</p>
                  <p className="text-sm text-white/60 leading-relaxed mb-5">{app.description}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] text-white/50">
                    {app.highlights.join(' · ')}
                  </span>

                  {app.storeUrl ? (
                    <div className="flex items-center gap-3">
                      {app.caseStudyPath && (
                        <Link
                          to={app.caseStudyPath}
                          className="text-xs font-medium text-white/75 hover:text-white transition-colors"
                        >
                          Case study
                        </Link>
                      )}
                      <a
                        href={app.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      >
                        {app.storeLabel}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <span className="font-mono-tech text-xs text-white/40">{app.storeLabel}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT BUILD ARCHETYPES */}
      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <h2
              className="display font-bold text-white leading-[1.05]"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)' }}
            >
              What we build for <span className="text-accent">founder teams.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/65 mt-3 leading-relaxed">
              Every client build uses one of three tested engineering architectures—so you get predictable Friday drops instead of custom boilerplate delays.
            </p>
          </div>

          <div
            data-apps-reveal
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden"
          >
            {studioBlueprints.map(({ code, Icon, title, desc, stack }) => (
              <div key={code} data-apps-item className="bg-black p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono-tech text-xs text-accent">{code}</span>
                    <Icon size={18} className="text-white/55" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">{desc}</p>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] text-white/50 mb-5">
                    {stack.join(' · ')}
                  </p>
                  <Link
                    to="/#hire"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:underline"
                  >
                    Scope this architecture <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT RELEASE IN LAB */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto rounded-2xl border border-dashed border-white/18 bg-black p-8 sm:p-12 text-center">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-accent mb-4">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>In the studio lab</span>
          </div>
          <h2 className="display text-2xl sm:text-3xl font-bold text-white mb-3">
            More studio apps ship only when they feel effortless.
          </h2>
          <p className="text-sm text-white/60 max-w-md mx-auto mb-7 leading-relaxed">
            Want us to engineer yours next? Share a short brief and we'll map your launch window in 24 hours.
          </p>
          <Link to="/#hire" className="btn-primary-amber px-6 py-3 rounded-xl text-sm">
            Start a project <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
