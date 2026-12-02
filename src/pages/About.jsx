import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Eye, Flame, Mail, ShieldCheck } from 'lucide-react'
import { studioConfig } from '../data/studioConfig'
import { loadGsap, setupRevealBatch } from '../lib/motion'

const principles = [
  {
    Icon: Flame,
    title: 'Built to be felt, not just shipped',
    desc: 'Most mobile apps fail in the first 30 seconds because they feel sluggish or indifferent. We treat easing curves, keyboard avoidance, and haptics as core engineering—not polish tacked on at the end.'
  },
  {
    Icon: Eye,
    title: 'Radical clarity in the open',
    desc: 'No mysterious sprint black boxes. You see every commit in your GitHub repository, test live builds on your own phone every Friday, and talk directly with the people building it.'
  },
  {
    Icon: Code2,
    title: 'Zero handoff hostage',
    desc: 'Every Figma token, Supabase schema, and Expo pipeline lives inside accounts you own from day one. When we finish, your future team inherits clean, documented software.'
  }
]

const milestones = [
  {
    date: 'Mar 2026',
    tag: 'SoQuit v1.2',
    title: 'Android stability & background reliability',
    detail: 'Hardened notification scheduling and zero-crash local state storage across Android 14+ devices.'
  },
  {
    date: 'May 2026',
    tag: 'SoQuit v2.0',
    title: 'Complete dark-mode ground-up rewrite',
    detail: 'Re-architected the full codebase on modern Expo + Reanimated gestures for locked 60fps interaction.'
  },
  {
    date: 'Jul 2026',
    tag: 'SoQuit v2.1',
    title: 'Time-of-day craving analytics & studio expansion',
    detail: 'Added calm pattern insights to SoQuit and opened dedicated fixed-price sprint slots for startup founders.'
  }
]

export default function About() {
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
        gsap.from('.about-hero-anim', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform,opacity'
        })
        setupRevealBatch(gsap, ScrollTrigger, '[data-about-item]')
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
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h1
              className="about-hero-anim display font-semibold text-white leading-[1.02]"
              style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
            >
              An independent studio obsessed with apps that{' '}
              <span className="text-accent">move right.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="about-hero-anim text-sm sm:text-base text-white/65 leading-relaxed">
              We build and maintain our own consumer mobile products alongside fixed-scope launches for founders who care about craft and speed.
            </p>
          </div>
        </div>
      </section>

      {/* STUDIO THESIS */}
      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/14 bg-black p-7 sm:p-8">
              <p className="font-mono-tech text-xs text-accent mb-4">Studio snapshot</p>
              <div className="space-y-5 divide-y divide-white/10">
                <div className="pt-1">
                  <p className="display text-3xl font-bold text-white">Senior-only</p>
                  <p className="text-xs text-white/55 mt-1">Direct engineering &amp; design execution—no layers</p>
                </div>
                <div className="pt-4">
                  <p className="display text-3xl font-bold text-accent">Friday drops</p>
                  <p className="text-xs text-white/55 mt-1">Weekly TestFlight &amp; Android builds in your hands</p>
                </div>
                <div className="pt-4">
                  <p className="display text-3xl font-bold text-white">50 / 50</p>
                  <p className="text-xs text-white/55 mt-1">Fixed scope · half at kickoff, half on store launch</p>
                </div>
                <div className="pt-4">
                  <p className="text-xs text-white/55 leading-relaxed">{studioConfig.locationNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2
              className="display font-bold text-white leading-[1.06]"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)' }}
            >
              Why we ship our own products before taking yours.
            </h2>
            <p className="text-base text-white/70 leading-relaxed">
              Too many dev shops treat client work like a checklist: wire a quick screen, push a build that freezes on slow networks, and vanish once the invoice clears. When you ship your own apps to real users—handling crash reports, OS upgrades, and App Store guidelines yourself—you stop tolerating shortcuts.
            </p>
            <p className="text-base text-white/60 leading-relaxed">
              That's how MoveXLabs (also searched as MoveX Labs or MoveX) works. Based in India and partnering with founders globally, we keep our team intentionally small so every project gets direct senior attention from first Figma frame to store approval.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/apps" className="btn-secondary-black px-5 py-3 rounded-xl text-sm">
                See SoQuit live
              </Link>
              <Link to="/#hire" className="btn-primary-amber px-6 py-3 rounded-xl text-sm">
                Work with us <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2
            className="display font-bold text-white mb-12"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)' }}
          >
            How we <span className="text-accent">operate.</span>
          </h2>
          <div
            data-about-group
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden"
          >
            {principles.map(({ Icon, title, desc }) => (
              <div key={title} data-about-item className="bg-black p-7 sm:p-8">
                <span className="w-10 h-10 rounded-xl border border-white/14 flex items-center justify-center text-accent mb-5">
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-white mb-2.5">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELEASE LOG */}
      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2
            className="display font-bold text-white mb-10"
            style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)' }}
          >
            Recent studio <span className="text-accent">shipping log.</span>
          </h2>
          <div data-about-group className="divide-y divide-white/10 border-y border-white/10">
            {milestones.map((item) => (
              <div
                key={item.tag}
                data-about-item
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-3 flex items-center gap-3 font-mono-tech text-xs">
                  <span className="text-white/45">{item.date}</span>
                  <span className="text-accent">{item.tag}</span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSE CTA */}
      <section className="cta-spotlight py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-accent mb-4">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>Direct studio contact</span>
          </div>
          <h2 className="display text-3xl sm:text-5xl font-bold text-white mb-5">
            Want our team on your next <span className="text-accent">launch?</span>
          </h2>
          <p className="text-base text-white/65 mb-8">
            Send a note about what you're shipping. We answer personally within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link to="/#studio-brief-builder" className="btn-primary-amber px-7 py-3.5 rounded-xl text-sm">
              Start a project brief
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={`mailto:${studioConfig.email}`} className="btn-secondary-black px-6 py-3.5 rounded-xl text-sm">
              <Mail size={15} aria-hidden="true" />
              {studioConfig.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
