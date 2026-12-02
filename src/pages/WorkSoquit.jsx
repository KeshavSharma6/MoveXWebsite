import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { MobileWidget } from '../components/MobileWidget'
import { soquitMediaSlot } from '../data/showcaseMedia'
import { studioConfig } from '../data/studioConfig'

const architectureDecisions = [
  {
    title: 'Local-first SQLite state',
    body: 'SoQuit stores user habit timelines and craving logs locally with SQLite so every screen opens offline in milliseconds without an account wall.'
  },
  {
    title: '60fps Reanimated feedback',
    body: 'Smooth visual progress rings, gesture transitions, and calm dark-mode contrast keep daily interactions crisp across Android 14+ devices.'
  },
  {
    title: 'Zero trackers & minimal permissions',
    body: 'Built without ad SDKs or behavioral analytics bloat, proving real-world Android store approval compliance before client code ever ships.'
  }
]

const milestones = [
  'v1.2 — Hardened notification scheduling and zero-crash offline persistence.',
  'v2.0 — Complete dark-mode ground-up rewrite with modern Expo & Reanimated.',
  'v2.1 — Time-of-day craving insights and streamlined Google Play release pipeline.'
]

export default function WorkSoquit() {
  return (
    <div className="bg-black text-white pt-32 sm:pt-36">
      <section className="px-6 pb-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono-tech text-white/55 hover:text-accent mb-8 transition-colors"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              Back to MoveXLabs studio
            </Link>

            <div className="flex items-center gap-4 mb-5">
              <img
                src="/soquit-logo.webp"
                alt="SoQuit app icon showing pixel-art golden lock and eye mark"
                width="64"
                height="64"
                fetchPriority="high"
                decoding="sync"
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <span className="font-mono-tech text-xs text-accent">
                In-house studio product · Android · v2.1
              </span>
            </div>

            <h1
              className="display font-semibold text-white leading-[1.03] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.1rem)' }}
            >
              SoQuit case study: Offline-first Android habit engineering.
            </h1>

            <p className="text-base sm:text-lg text-white/70 mt-6 leading-relaxed">
              Before building mobile apps for founders, MoveXLabs built and shipped SoQuit—our own smoke-free habit companion on Google Play. Maintaining a live consumer app keeps our studio sharp on real store rules, offline state, and crash-free releases.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href={studioConfig.playStoreSoquitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber px-6 py-3 rounded-xl text-sm"
              >
                View SoQuit on Google Play
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link to="/apps" className="btn-secondary-black px-6 py-3 rounded-xl text-sm">
                See all 4 studio apps
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[285px]">
              <MobileWidget item={soquitMediaSlot} featured priority />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-10">
            Key mobile engineering decisions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {architectureDecisions.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/12 bg-black p-6">
                <h3 className="text-lg font-semibold text-white mb-2.5">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="display text-2xl sm:text-3xl font-semibold text-white mb-5">
              Release progression
            </h2>
            <ul className="space-y-3">
              {milestones.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-white/75">
                  <Check size={15} className="text-accent shrink-0 mt-1" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            {/* TODO: Replace with verified Play Store metrics, user quotes, or SoQuit screen walkthrough */}
            <div className="rounded-2xl border border-dashed border-white/20 bg-black p-6">
              <p className="font-mono-tech text-xs text-accent mb-2">
                TODO · Verified Outcomes &amp; Screen Captures
              </p>
              <h3 className="text-lg font-semibold text-white mb-2">
                Drop in SoQuit app screenshots or verified Play Console metrics
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Add verified download milestones, crash-free session rates from Play Console, and real screen captures via src/data/showcaseMedia.js when ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-spotlight py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-4">
            Want the same studio craft inside your mobile app?
          </h2>
          <Link to="/#studio-brief-builder" className="btn-primary-amber px-7 py-3.5 rounded-xl text-sm">
            Start your project brief
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
