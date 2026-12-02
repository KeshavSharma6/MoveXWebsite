import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { tiers } from '../data/homeContent'
import { studioConfig } from '../data/studioConfig'

export default function Pricing() {
  return (
    <div className="bg-black text-white pt-32 sm:pt-36">
      <section className="px-6 pb-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono-tech text-white/55 hover:text-accent mb-8 transition-colors"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to MoveXLabs studio
          </Link>

          <h1
            className="display font-semibold text-white leading-[1.03] tracking-[-0.035em] max-w-4xl"
            style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.3rem)' }}
          >
            Fixed mobile app development{' '}
            <span className="text-accent">pricing &amp; timelines.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mt-5 leading-relaxed">
            Every engagement includes Week 1 scope lock, Friday TestFlight and Android builds, 100% ownership in your GitHub organization, and $0 App Store / Google Play rejection fix coverage.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="display text-2xl sm:text-3xl font-semibold text-white">
              Choose your fixed-scope track
            </h2>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-white/70">
              <ShieldCheck size={15} className="text-accent" aria-hidden="true" />
              <span>50% kickoff · 50% upon store review approval</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between bg-black border ${
                  tier.featured
                    ? 'border-accent/70 shadow-[0_0_48px_-24px_var(--accent)]'
                    : 'border-white/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-sm font-semibold text-white">{tier.name}</h3>
                    {tier.featured && (
                      <span className="font-mono-tech text-xs text-accent">Recommended</span>
                    )}
                  </div>
                  <p className="display font-semibold text-3xl text-white tabular-nums">{tier.price}</p>
                  <p className="font-mono-tech text-xs text-accent mt-1">{tier.timeline}</p>
                  <p className="text-xs text-white/60 mt-3 pb-5 border-b border-white/10 min-h-[54px]">
                    {tier.desc}
                  </p>
                  <ul className="space-y-3 py-5 text-xs text-white/75">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={14} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/?track=${tier.id}#studio-brief-builder`}
                  className={`${
                    tier.featured ? 'btn-primary-amber' : 'btn-secondary-black'
                  } w-full py-3 rounded-xl text-xs font-semibold text-center`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/12 bg-black p-6">
              <h3 className="text-lg font-semibold text-white mb-2">
                Included across every track
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {studioConfig.locationNote}. You speak directly with engineers via Slack and Loom, own every repo commit from day one, and never face surprise hourly invoices.
              </p>
            </div>

            {/* TODO: Replace placeholder with add-on modules or retainer SLAs if needed */}
            <div className="rounded-2xl border border-dashed border-white/20 bg-black p-6">
              <p className="font-mono-tech text-xs text-accent mb-1.5">TODO · Scope Add-ons &amp; FAQs</p>
              <h3 className="text-lg font-semibold text-white mb-2">
                Optional custom scope notes
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Add optional pricing breakdowns for AI API integrations, Bluetooth/hardware modules, or post-launch monthly maintenance retainers here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-spotlight py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="display text-3xl sm:text-4xl font-semibold text-white mb-4">
            Lock your fixed timeline today.
          </h2>
          <Link to="/#studio-brief-builder" className="btn-primary-amber px-7 py-3.5 rounded-xl text-sm">
            Continue to interactive project brief
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
