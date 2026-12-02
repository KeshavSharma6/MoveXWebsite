import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function LegalSection({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-base font-semibold text-white mb-3 tracking-tight">{title}</h2>
      <div className="text-sm sm:text-[15px] text-white/65 leading-[1.75] space-y-3">{children}</div>
    </section>
  )
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <h1 className="display text-4xl font-bold text-white mb-3">Privacy Policy</h1>
          <p className="font-mono-tech text-xs text-accent">Legal · Last updated: July 2026</p>
        </div>

        <div className="rounded-2xl p-5 sm:p-6 mb-10 border border-accent/35 bg-accent/[0.04]">
          <p className="text-sm font-semibold text-accent mb-1.5">Plain-language summary</p>
          <p className="text-sm text-white/75 leading-relaxed">
            We collect as little data as possible—only what is required for basic account functionality such as your chosen username and email. We do not sell your data or track you across apps.
          </p>
        </div>

        <div className="h-px bg-white/10 mb-10" aria-hidden="true" />

        <LegalSection title="1. Who we are">
          <p>
            MoveXLabs is an independent mobile app studio based in India building apps for Android and iOS. Reach us anytime at{' '}
            <a href="mailto:mail@movexlabs.com" className="text-accent link-underline">
              mail@movexlabs.com
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title="2. What we collect">
          <p>
            <strong className="text-white font-medium">Account Data:</strong> We collect your username and email address when you create an account to provide core app functionality.
          </p>
          <p>
            <strong className="text-white font-medium">SoQuit:</strong> Stores your personal health and progress records locally on your device. We do not run servers that harvest your personal health logs.
          </p>
          <p>
            We may collect anonymous, aggregated crash diagnostics through Firebase Crashlytics strictly to resolve app bugs. If you email us, we keep your message only to reply.
          </p>
        </LegalSection>

        <LegalSection title="3. What we never collect">
          <ul className="space-y-2">
            {[
              'Identity documents outside your chosen username and email',
              'Precise device location data',
              'Contacts, photos, or unrelated device files',
              'Cross-app behavioral tracking or ad profiling'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection title="4. Third-party services">
          <p>
            Our mobile apps may use Firebase (by Google) for anonymous crash diagnostics. Review Google's privacy policy at{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white link-underline"
            >
              policies.google.com/privacy
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection title="5. Storage, retention & your rights">
          <p>
            App records live locally on your device and are removed when you uninstall the app. You can also request account removal via our{' '}
            <Link to="/delete-account" className="text-accent link-underline">
              Account Deletion page
            </Link>{' '}
            or by emailing{' '}
            <a href="mailto:mail@movexlabs.com" className="text-white link-underline">
              mail@movexlabs.com
            </a>
            . We respond within 5 business days.
          </p>
        </LegalSection>

        <LegalSection title="6. Children">
          <p>Our apps are not intended for children under 13 and we do not knowingly collect data from children.</p>
        </LegalSection>

        <div className="pt-8 border-t border-white/10">
          <Link to="/" className="btn-secondary-black px-5 py-2.5 rounded-xl text-xs">
            <ArrowLeft size={14} aria-hidden="true" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
