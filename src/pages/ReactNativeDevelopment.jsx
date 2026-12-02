import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Code2, Cpu, Layers } from 'lucide-react'
import { processStepSpecs, stackRows } from '../data/homeContent'

const nativeAdvantages = [
  {
    Icon: Cpu,
    title: 'One codebase, true iOS & Android execution',
    body: 'React Native paired with Expo EAS compiles cleanly to native iOS and Android binaries without maintaining two separate mobile teams.'
  },
  {
    Icon: Layers,
    title: '60fps gestures & custom native modules',
    body: 'Reanimated, Rive, and direct Swift or Kotlin native bridges handle smooth gestures, offline SQLite storage, camera modules, and BLE hardware.'
  },
  {
    Icon: Code2,
    title: 'Production backend, billing & analytics wired',
    body: 'We pair mobile UI with tested Supabase RLS or Convex schemas, RevenueCat StoreKit 2 paywalls, and privacy-respecting PostHog funnels.'
  }
]

export default function ReactNativeDevelopment() {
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
            React Native &amp; native iOS / Android{' '}
            <span className="text-accent">development studio.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mt-6 leading-relaxed">
            MoveXLabs engineers native-feeling mobile applications for founders who care about frame pacing, clean GitHub architecture, and deterministic launch dates—delivering signed TestFlight and Android builds every Friday.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link to="/pricing" className="btn-primary-amber px-6 py-3 rounded-xl text-sm">
              Compare fixed scopes
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/work/soquit" className="btn-secondary-black px-6 py-3 rounded-xl text-sm">
              Inspect SoQuit case study
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-10">
            How we engineer mobile apps that feel native
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nativeAdvantages.map(({ Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-white/12 bg-black p-6">
                <Icon size={20} className="text-accent mb-4" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-8">
            Core mobile technology ledger
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {stackRows.map((row) => (
              <div key={row.num} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
                <div className="md:col-span-3 flex items-center gap-2.5">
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

      <section className="py-20 md:py-28 px-6 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-8">
            Friday shipping cadence ({processStepSpecs.length} stages)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processStepSpecs.map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/12 bg-black p-6">
                <p className="font-mono-tech text-xs text-accent mb-2">
                  {step.num} / {step.timing}
                </p>
                <h3 className="text-lg font-semibold text-white mb-3">{step.title}</h3>
                <ul className="space-y-2 text-xs text-white/60">
                  {step.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* TODO: Replace placeholder note with verified performance telemetry or client repository walk-through */}
          <div className="mt-10 rounded-2xl border border-dashed border-white/20 p-6">
            <p className="font-mono-tech text-xs text-accent mb-2">TODO · Studio Architecture Notes</p>
            <p className="text-sm text-white/60 leading-relaxed">
              Add verified app launch examples, TestFlight workflow screenshots, or hardware bridge details specific to upcoming client vertical specialties here.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-spotlight py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-4">
            Ready to build your iOS &amp; Android launch?
          </h2>
          <Link to="/#studio-brief-builder" className="btn-primary-amber px-7 py-3.5 rounded-xl text-sm">
            Scope your build
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
