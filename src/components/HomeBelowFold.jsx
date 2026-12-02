import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Mail,
  PenTool,
  Plus,
  Rocket,
  ShieldCheck,
  Terminal
} from 'lucide-react'
import { MobileWidget } from './MobileWidget'
import { soquitMediaSlot } from '../data/showcaseMedia'
import { studioConfig } from '../data/studioConfig'
import { faqs } from '../data/faqs'
import {
  manifestoText,
  processStepSpecs,
  stackRows,
  studioCommitments,
  tiers
} from '../data/homeContent'
import { loadGsap, setupRevealBatch } from '../lib/motion'
import {
  ConvexMark,
  ExpoMark,
  FigmaMark,
  KotlinMark,
  PostHogMark,
  ReactMark,
  RevenueCatMark,
  RiveMark,
  SupabaseMark,
  SwiftMark
} from './BrandMarks'

const stepIconMap = {
  compass: Compass,
  pen: PenTool,
  code: Code2,
  rocket: Rocket
}

const trackLabelById = {
  vibe: 'Vibe-Code Finish ($3,900)',
  mvp: 'MVP Package ($6,500)',
  full: 'Full Production Build ($15,900)',
  custom: 'Custom & Retainer'
}

export default function HomeBelowFold() {
  const belowRef = useRef(null)
  const manifestoRef = useRef(null)
  const marqueeRef = useRef(null)
  const processLineRef = useRef(null)
  const [marqueePaused, setMarqueePaused] = useState(false)

  const [searchParams] = useSearchParams()
  const trackParam = searchParams.get('track')

  const [rescueTab, setRescueTab] = useState('after')

  const [manualTier, setManualTier] = useState(null)
  const selectedTier =
    manualTier || (trackParam && trackLabelById[trackParam]) || 'Full Production Build ($15,900)'
  const [targetPlatform, setTargetPlatform] = useState('iOS & Android')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [projectNote, setProjectNote] = useState('')
  const [intakeError, setIntakeError] = useState('')
  const [intakeState, setIntakeState] = useState('editing') // 'editing' | 'submitting' | 'ready' | 'submitted'
  const [copiedBrief, setCopiedBrief] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let cancelled = false
    let revertFn = () => {}

    const runMotion = async () => {
      const motion = await loadGsap({ withSplitText: true })
      if (cancelled || !motion) return
      const { gsap, ScrollTrigger, SplitText } = motion
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (manifestoRef.current && SplitText) {
          SplitText.create(manifestoRef.current, {
            type: 'lines',
            linesClass: 'fill-line',
            autoSplit: true,
            onSplit: (self) => {
              const tl = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                  trigger: manifestoRef.current,
                  start: 'top 85%',
                  end: 'bottom 55%',
                  scrub: 0.45
                }
              })
              self.lines.forEach((line) => {
                tl.to(line, { backgroundPosition: '0% 0', duration: 1 })
              })
              return tl
            }
          })
        }

        setupRevealBatch(gsap, ScrollTrigger, '[data-reveal-item]')

        if (processLineRef.current) {
          gsap.fromTo(
            processLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#process',
                start: 'top 72%',
                end: 'bottom 60%',
                scrub: 0.4
              }
            }
          )
        }
      })

      revertFn = () => mm.revert()
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(runMotion)
    } else {
      runMotion()
    }

    return () => {
      cancelled = true
      revertFn()
    }
  }, [])

  useEffect(() => {
    const el = marqueeRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setMarqueePaused(!entry.isIntersecting),
      { rootMargin: '120px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const buildBriefText = () => {
    const namePart = clientName.trim() || 'Not provided'
    const emailPart = clientEmail.trim() || 'Not provided'
    const notePart = projectNote.trim() || 'Looking to scope and launch our mobile app.'
    return `Hi MoveXLabs,\n\nName: ${namePart}\nTrack: ${selectedTier}\nPlatform: ${targetPlatform}\nReply email: ${emailPart}\nOverview: ${notePart}\n`
  }

  const mailSubject = `Project Inquiry — ${selectedTier}`
  const mailBody = buildBriefText()
  const mailtoHref = `mailto:${studioConfig.email}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    studioConfig.email
  )}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    studioConfig.email
  )}&subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText())
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 1800)
    } catch {
      // Clipboard blocked in restricted context; mail links remain available
    }
  }

  const handleIntakeSubmit = async (e) => {
    e.preventDefault()
    const trimmedEmail = clientEmail.trim()
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setIntakeError('Enter a valid email address so we know where to reply.')
      return
    }
    setIntakeError('')

    if (studioConfig.formEndpoint) {
      setIntakeState('submitting')
      try {
        const res = await fetch(studioConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: clientName.trim(),
            email: trimmedEmail,
            track: selectedTier,
            platform: targetPlatform,
            summary: projectNote.trim()
          })
        })
        if (res.ok) {
          setIntakeState('submitted')
          return
        }
      } catch {
        // Fall through to instant clipboard + mail provider buttons if endpoint isn't configured or fails
      }
    }

    await handleCopyBrief()
    setIntakeState('ready')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioConfig.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      if (typeof window !== 'undefined') {
        window.location.href = `mailto:${studioConfig.email}`
      }
    }
  }

  return (
    <div ref={belowRef}>
      {/* 2. STUDIO TALKING — OPEN SCROLL-FILL MANIFESTO */}
      <section id="manifesto" className="py-24 md:py-36 px-6 border-b border-white/10 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="sr-only">How MoveXLabs builds mobile apps</h2>
          <p ref={manifestoRef} className="fill-statement max-w-5xl">
            {manifestoText}
          </p>

          <p className="mt-8 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            No sales team handing your idea off to strangers. When you message{' '}
            <span className="text-accent font-medium">MoveXLabs</span>, you're talking directly with the engineer tuning your animations and clearing App Store review.
          </p>

          <div
            data-reveal-group
            className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 mt-14 border-t border-white/10"
          >
            {studioCommitments.map((item) => (
              <div key={item.num} data-reveal-item>
                <span className="font-mono-tech text-xs text-accent">{item.num}</span>
                <h3 className="text-lg font-semibold text-white mt-2.5 mb-2">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VIBE-CODE RESCUE — ASYMMETRIC SPLIT */}
      <section id="vibe-coding" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2
              className="display font-semibold text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)' }}
            >
              Cursor got you to 80%.{' '}
              <span className="text-accent">We ship the stubborn 20%.</span>
            </h2>
            <p className="text-base text-white/65 mt-5 leading-relaxed">
              AI generators sprint through mock screens, then stall on tangled React hooks, hardcoded JSON, keyboard overlaps, and App Store review rules. Send us your repo—we untangle the architecture and launch it cleanly in 2 to 3 weeks.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setManualTier('Vibe-Code Finish ($3,900)')
                  document.getElementById('studio-brief-builder')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
                className="btn-primary-amber px-6 py-3 rounded-xl text-sm"
              >
                Finish my AI prototype
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link
                to="/finish-ai-prototype"
                className="font-mono-tech text-xs text-accent hover:text-white transition-colors"
              >
                Prototype rescue details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-black p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Terminal size={16} className="text-accent" aria-hidden="true" />
                  <span className="font-mono-tech text-xs text-white/80">
                    {rescueTab === 'before' ? 'audit/ai-prototype.log' : 'handoff/production-release.log'}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Compare AI prototype versus MoveXLabs refactor"
                  className="inline-flex items-center gap-5 text-xs font-mono-tech"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={rescueTab === 'before'}
                    onClick={() => setRescueTab('before')}
                    className={`pb-1 border-b-2 transition-colors ${
                      rescueTab === 'before'
                        ? 'border-white text-white font-semibold'
                        : 'border-transparent text-white/45 hover:text-white'
                    }`}
                  >
                    80% Prototype
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={rescueTab === 'after'}
                    onClick={() => setRescueTab('after')}
                    className={`pb-1 border-b-2 transition-colors ${
                      rescueTab === 'after'
                        ? 'border-accent text-accent font-semibold'
                        : 'border-transparent text-white/45 hover:text-white'
                    }`}
                  >
                    100% Shipped
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/10">
                {(rescueTab === 'before'
                  ? [
                      {
                        label: 'State & Navigation',
                        detail: 'Prop-drilled hooks resetting scroll, duplicate listeners, broken Android back behavior.'
                      },
                      {
                        label: 'Backend & Auth',
                        detail: 'Hardcoded mock arrays, exposed client keys, and dropped OAuth sessions on restart.'
                      },
                      {
                        label: 'Mobile Feel & Store',
                        detail: 'WebView stutter, keyboard covering inputs, missing delete-account flow & privacy manifest.'
                      }
                    ]
                  : [
                      {
                        label: 'Clean Expo Router',
                        detail: 'Modular screens, typed data contracts, FlashList & Reanimated gestures locked at 60fps.'
                      },
                      {
                        label: 'Production Cloud',
                        detail: 'Verified Supabase RLS or Convex sync, Apple/Google sign-in, push alerts, and offline cache.'
                      },
                      {
                        label: 'Store Clearance',
                        detail: 'RevenueCat sandbox verified, compliance screens wired, approved live on App Store & Play.'
                      }
                    ]
                ).map((row, idx) => (
                  <div key={row.label} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span
                      className={`font-mono-tech text-xs mt-0.5 ${
                        rescueTab === 'before' ? 'text-white/40' : 'text-accent'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{row.label}</p>
                      <p className="text-sm text-white/60 mt-1 leading-relaxed">{row.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FLAGSHIP PRODUCT: SOQUIT */}
      <section id="work" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/soquit-logo.webp"
                alt="SoQuit app icon showing pixel-art golden lock and eye mark"
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                className="w-14 h-14 rounded-2xl object-cover"
              />
              <div>
                <h2
                  className="display font-semibold text-white leading-none"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
                >
                  SoQuit<span className="text-accent">.</span>
                </h2>
                <p className="font-mono-tech text-xs text-accent mt-1.5">
                  In-house studio product · Android · v2.1
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-6">
              SoQuit is our flagship live consumer app—built and maintained in-house alongside our 4 studio apps so we stay sharp on real App Store guidelines, offline SQLite speed, and crash-free releases before touching client code.
            </p>

            <div className="grid grid-cols-3 gap-4 py-5 my-7 border-y border-white/10">
              <div>
                <p className="font-mono-tech text-base font-semibold text-accent">Offline-first</p>
                <p className="text-xs text-white/50 mt-1">Local SQLite data</p>
              </div>
              <div>
                <p className="font-mono-tech text-base font-semibold text-white">60fps</p>
                <p className="text-xs text-white/50 mt-1">Reanimated UI</p>
              </div>
              <div>
                <p className="font-mono-tech text-base font-semibold text-white">Zero ads</p>
                <p className="text-xs text-white/50 mt-1">No trackers</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={studioConfig.playStoreSoquitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber px-6 py-3 rounded-xl text-sm"
              >
                View on Google Play
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link to="/work/soquit" className="btn-secondary-black px-5 py-3 rounded-xl text-sm">
                Read SoQuit case study
              </Link>
              <Link to="/apps" className="font-mono-tech text-xs text-accent hover:text-white transition-colors">
                See all 4 studio apps →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[290px]">
              <MobileWidget item={soquitMediaSlot} featured />
            </div>
          </div>
        </div>
      </section>

      {/* 5. STACK */}
      <section id="tech" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <h2
                className="display font-semibold text-white leading-[1.04]"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)' }}
              >
                Proven tools that keep{' '}
                <span className="text-accent">launch week calm.</span>
              </h2>
              <p className="text-base text-white/65 mt-4 leading-relaxed">
                Every app we ship runs on technologies our studio uses in production every week.
              </p>
            </div>
            <Link
              to="/react-native-development"
              className="font-mono-tech text-xs text-accent hover:text-white transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              React Native architecture <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div
            ref={marqueeRef}
            data-paused={marqueePaused ? 'true' : 'false'}
            className="marquee-viewport py-6 mb-14 border-y border-white/10"
          >
            <div className="marquee-track">
              {[...Array(2)].map((_, loopIdx) => (
                <div key={loopIdx} className="flex items-center gap-12 shrink-0">
                  {[
                    { Mark: ReactMark, name: 'React Native' },
                    { Mark: ExpoMark, name: 'Expo EAS' },
                    { Mark: SwiftMark, name: 'Swift' },
                    { Mark: KotlinMark, name: 'Kotlin' },
                    { Mark: SupabaseMark, name: 'Supabase' },
                    { Mark: ConvexMark, name: 'Convex' },
                    { Mark: RevenueCatMark, name: 'RevenueCat' },
                    { Mark: PostHogMark, name: 'PostHog' },
                    { Mark: RiveMark, name: 'Rive' },
                    { Mark: FigmaMark, name: 'Figma' }
                  ].map(({ Mark, name }) => (
                    <span
                      key={`${loopIdx}-${name}`}
                      className="inline-flex items-center gap-2.5 text-white/45 hover:text-accent transition-colors text-sm font-medium whitespace-nowrap"
                    >
                      <Mark className="w-5 h-5" />
                      <span>{name}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div data-reveal-group className="divide-y divide-white/10 border-b border-white/10">
            {stackRows.map((row) => (
              <div
                key={row.num}
                data-reveal-item
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3 flex items-center gap-3">
                  <span className="font-mono-tech text-xs text-accent">{row.num}</span>
                  <h3 className="text-base font-semibold text-white">{row.area}</h3>
                </div>
                <div className="md:col-span-4 font-mono-tech text-xs text-white/75">{row.tools}</div>
                <div className="md:col-span-5 text-sm text-white/60 leading-relaxed">{row.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section id="process" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <h2
              className="display font-semibold text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)' }}
            >
              Four predictable steps to{' '}
              <span className="text-accent">App Store launch.</span>
            </h2>
            <p className="text-base text-white/65 mt-4 leading-relaxed">
              No bloated discovery phase. You install real builds on your phone every Friday.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-white/12" aria-hidden="true">
              <div
                ref={processLineRef}
                className="h-full w-full origin-left bg-gradient-to-r from-accent via-accent to-accent-deep"
              />
            </div>

            <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {processStepSpecs.map(({ id, num, timing, title, items }) => {
                const Icon = stepIconMap[id]
                return (
                  <div key={num} data-reveal-item className="pt-1">
                    <div className="w-14 h-14 rounded-full border border-white/18 bg-black flex items-center justify-center mb-6 relative z-10">
                      <Icon size={20} className="text-accent" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-accent mb-2">
                      <span>{num}</span>
                      <span className="text-white/30">/</span>
                      <span className="text-white/55">{timing}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
                    <ul className="space-y-2 text-sm text-white/60">
                      {items.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent/75 mt-2 shrink-0" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FIXED PRICING & LIVE BRIEF BUILDER */}
      <section id="hire" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2
                className="display font-semibold text-white leading-[1.04]"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)' }}
              >
                Transparent pricing.{' '}
                <span className="text-accent">Locked before code starts.</span>
              </h2>
              <p className="text-base text-white/65 mt-4 leading-relaxed">
                Pick the engagement that matches where your app stands today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-mono-tech">
              <div className="inline-flex items-center gap-2 text-white/70">
                <ShieldCheck size={15} className="text-accent" aria-hidden="true" />
                <span>Store approval guarantee · 100% your GitHub</span>
              </div>
              <Link to="/pricing" className="text-accent hover:text-white transition-colors">
                Full pricing page →
              </Link>
            </div>
          </div>

          <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                data-reveal-item
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-black border transition-colors ${
                  tier.featured
                    ? 'border-accent/70 shadow-[0_0_48px_-24px_var(--accent)]'
                    : 'border-white/12 hover:border-white/24'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-sm font-semibold text-white">{tier.name}</h3>
                    {tier.featured && (
                      <span className="font-mono-tech text-xs text-accent">Recommended</span>
                    )}
                  </div>

                  <p className="display font-semibold text-3xl sm:text-4xl text-white tabular-nums">{tier.price}</p>
                  <p className="font-mono-tech text-xs text-accent mt-1">{tier.timeline}</p>
                  <p className="text-xs text-white/60 mt-3 pb-5 border-b border-white/10 min-h-[54px]">
                    {tier.desc}
                  </p>

                  <ul className="space-y-3 py-5 text-xs sm:text-sm text-white/75">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={14} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setManualTier(`${tier.name} (${tier.price})`)
                    document.getElementById('studio-brief-builder')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }}
                  className={`${
                    tier.featured ? 'btn-primary-amber' : 'btn-secondary-black'
                  } w-full py-3 rounded-xl text-xs font-semibold mt-4`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Direct Studio Onboarding & Intake */}
          <div
            id="studio-brief-builder"
            className="mt-10 rounded-2xl border border-white/14 bg-black p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <h3 className="display text-2xl font-semibold text-white mb-2">
                  What happens after you reach out
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-6">
                  {studioConfig.locationNote}.
                </p>

                <div className="space-y-4 border-t border-white/10 pt-5 text-xs sm:text-sm">
                  <div className="flex gap-3.5">
                    <span className="font-mono-tech text-xs text-accent shrink-0 pt-0.5 w-16">
                      Within 24h
                    </span>
                    <p className="text-white/75 leading-relaxed">
                      Direct reply from an engineer with a Loom breakdown or a quick 15-minute alignment call.
                    </p>
                  </div>
                  <div className="flex gap-3.5">
                    <span className="font-mono-tech text-xs text-accent shrink-0 pt-0.5 w-16">
                      Within 48h
                    </span>
                    <p className="text-white/75 leading-relaxed">
                      Locked fixed scope, Friday build calendar, and invite to your private Slack + GitHub repo.
                    </p>
                  </div>
                  <div className="flex gap-3.5">
                    <span className="font-mono-tech text-xs text-accent shrink-0 pt-0.5 w-16">
                      50 / 50
                    </span>
                    <p className="text-white/75 leading-relaxed">
                      Half at kickoff, half when your builds pass App Store and Google Play review ($0 rejection fix fee).
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {intakeState === 'submitted' ? (
                  <div className="rounded-xl border border-accent/50 bg-accent/[0.05] p-6 sm:p-7">
                    <div className="flex items-center gap-2.5 text-accent font-semibold text-base mb-2">
                      <Check size={18} aria-hidden="true" />
                      <span>Brief received</span>
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed mb-5">
                      Thanks—we got your note for <strong className="text-white">{selectedTier}</strong> ({targetPlatform}) and will reply to <strong className="text-white">{clientEmail}</strong> within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIntakeState('editing')}
                      className="btn-secondary-black px-4 py-2 rounded-lg text-xs"
                    >
                      Send another project note
                    </button>
                  </div>
                ) : intakeState === 'ready' ? (
                  <div className="rounded-xl border border-accent/50 bg-accent/[0.04] p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-accent font-semibold text-base mb-2">
                      <Check size={17} aria-hidden="true" />
                      <span>Brief copied to clipboard — pick how to send</span>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed mb-5">
                      Choose Gmail, Outlook, your mail app, or X DM—everything you filled out is already pre-filled and copied.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <a
                        href={gmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-amber px-5 py-2.5 rounded-xl text-xs sm:text-sm"
                      >
                        Open in Gmail
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                      <a
                        href={outlookHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary-black px-4 py-2.5 rounded-xl text-xs sm:text-sm"
                      >
                        Open in Outlook
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                      <a
                        href={mailtoHref}
                        className="btn-secondary-black px-4 py-2.5 rounded-xl text-xs sm:text-sm"
                      >
                        <Mail size={14} aria-hidden="true" />
                        Default Mail App
                      </a>
                      <a
                        href={studioConfig.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary-black px-4 py-2.5 rounded-xl text-xs sm:text-sm"
                      >
                        DM on X
                      </a>
                      {studioConfig.bookingUrl && (
                        <a
                          href={studioConfig.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-black px-4 py-2.5 rounded-xl text-xs sm:text-sm"
                        >
                          Book 15-min call
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10 text-xs">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="text-white/75 hover:text-accent inline-flex items-center gap-1.5"
                      >
                        <Copy size={13} aria-hidden="true" />
                        {copiedBrief ? 'Copied again' : 'Copy brief text'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIntakeState('editing')}
                        className="text-white/50 hover:text-white"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleIntakeSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block font-mono-tech text-[11px] text-white/45 mb-2">
                          Engagement track
                        </span>
                        <select
                          value={selectedTier}
                          onChange={(e) => setManualTier(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/18 text-sm text-white focus:border-accent"
                        >
                          <option value="Vibe-Code Finish ($3,900)">Vibe-Code Finish ($3,900)</option>
                          <option value="MVP Package ($6,500)">MVP Package ($6,500)</option>
                          <option value="Full Production Build ($15,900)">Full Production Build ($15,900)</option>
                          <option value="Custom & Retainer">Custom &amp; Retainer</option>
                        </select>
                      </label>

                      <div>
                        <span className="block font-mono-tech text-[11px] text-white/45 mb-2">
                          Target platform
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {['iOS & Android', 'iOS Only', 'Android'].map((plat) => (
                            <button
                              key={plat}
                              type="button"
                              onClick={() => setTargetPlatform(plat)}
                              className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-colors ${
                                targetPlatform === plat
                                  ? 'border-accent bg-accent/15 text-accent'
                                  : 'border-white/15 text-white/65 hover:text-white'
                              }`}
                            >
                              {plat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block font-mono-tech text-[11px] text-white/45 mb-2">
                          Your name (optional)
                        </span>
                        <input
                          type="text"
                          autoComplete="name"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="w-full px-4 py-3 rounded-xl bg-black border border-white/18 text-sm text-white placeholder:text-white/35 focus:border-accent"
                        />
                      </label>

                      <label className="block">
                        <span className="block font-mono-tech text-[11px] text-white/45 mb-2">
                          Your email
                        </span>
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          value={clientEmail}
                          onChange={(e) => {
                            setClientEmail(e.target.value)
                            if (intakeError) setIntakeError('')
                          }}
                          aria-invalid={intakeError ? 'true' : undefined}
                          aria-describedby={intakeError ? 'intake-email-error' : undefined}
                          placeholder="founder@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-black border border-white/18 text-sm text-white placeholder:text-white/35 focus:border-accent"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="block font-mono-tech text-[11px] text-white/45 mb-2">
                        Repo link, Figma URL, or project overview
                      </span>
                      <textarea
                        rows={3}
                        value={projectNote}
                        onChange={(e) => setProjectNote(e.target.value)}
                        placeholder="Cursor/Lovable prototype link, target launch date, or what your V1 needs to do..."
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/18 text-sm text-white placeholder:text-white/35 focus:border-accent resize-y"
                      />
                    </label>

                    {intakeError && (
                      <p id="intake-email-error" role="alert" className="text-xs text-accent">
                        {intakeError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={intakeState === 'submitting'}
                        className="btn-primary-amber px-6 py-3 rounded-xl text-sm disabled:opacity-60"
                      >
                        {intakeState === 'submitting' ? 'Sending...' : 'Continue with project brief'}
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>

                      {studioConfig.bookingUrl && (
                        <a
                          href={studioConfig.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-black px-5 py-3 rounded-xl text-sm"
                        >
                          Book 15-min call
                        </a>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STICKY FAQ (NATIVE <details>/<summary> FOR FULL CRAWLABLE DOM TEXT) */}
      <section id="faq" className="py-24 md:py-32 px-6 border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2
                className="display font-semibold text-white leading-[1.04]"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.4rem)' }}
              >
                Plain answers before <span className="text-accent">day one.</span>
              </h2>
              <p className="text-base text-white/65 mt-4 leading-relaxed max-w-md">
                Everything founders ask before handing over a repo or kicking off V1.
              </p>

              <div className="mt-8 pt-6 border-t border-white/10 max-w-sm">
                <p className="text-sm font-semibold text-white mb-1">Specific edge case?</p>
                <p className="text-xs text-white/55 mb-4">
                  Send your repo or Figma link—we reply within 24 hours.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${studioConfig.email}`}
                    className="btn-secondary-black px-4 py-2 rounded-lg text-xs font-mono-tech"
                  >
                    {studioConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-secondary-black px-3 py-2 rounded-lg text-xs font-mono-tech"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq, idx) => (
              <details key={faq.q} open={idx === 0} className="faq-row group">
                <summary className="w-full py-6 flex items-start justify-between gap-6 text-left">
                  <span className="faq-question text-base sm:text-lg font-medium text-white group-hover:text-white/85 transition-colors">
                    {faq.q}
                  </span>
                  <Plus
                    size={18}
                    className="faq-plus shrink-0 mt-1 text-white/50 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-6 text-sm text-white/65 leading-relaxed pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DIRECT STUDIO CLOSE */}
      <section id="contact" className="cta-spotlight py-28 md:py-36 px-6">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2
            className="display font-semibold text-white leading-[1.02]"
            style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
          >
            Bring us the sketch.{' '}
            <span className="text-accent">Or the 80% branch.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/65 max-w-xl mx-auto mt-6 mb-10 leading-relaxed">
            Tell us what your app needs to do and when you want it live. You'll hear back directly from the engineers building it within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                document.getElementById('studio-brief-builder')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
              className="btn-primary-amber px-8 py-4 rounded-xl text-sm sm:text-base"
            >
              Start your project brief
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-black px-7 py-4 rounded-xl text-sm sm:text-base"
            >
              Open Gmail ({studioConfig.email})
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
