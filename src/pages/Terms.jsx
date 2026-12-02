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

export default function Terms() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <h1 className="display text-4xl font-bold text-white mb-3">Terms of Service</h1>
          <p className="font-mono-tech text-xs text-accent">Legal · Last updated: July 2026</p>
        </div>

        <div className="h-px bg-white/10 mb-10" aria-hidden="true" />

        <LegalSection title="1. Acceptance">
          <p>
            By downloading or using any mobile application published by MoveXLabs, you agree to these terms. If you do not agree, discontinue use of our applications.
          </p>
        </LegalSection>

        <LegalSection title="2. Acceptable use">
          <p>Our apps are provided for personal, non-commercial use. You agree not to:</p>
          <ul className="space-y-2">
            {[
              'Reverse-engineer, decompile, or tamper with any application binary',
              'Use an application for unlawful or harmful activity',
              'Attempt unauthorized access to studio infrastructure',
              'Scrape or harvest automated data from our services'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection title="3. Intellectual property">
          <p>
            All studio software, design systems, and trademarks in MoveXLabs-published consumer apps belong to MoveXLabs. Client engagement source code belongs 100% to the respective client under written agreement.
          </p>
        </LegalSection>

        <LegalSection title="4. Warranty & limitation of liability">
          <p>
            Our consumer apps are provided "as is" without implied warranty. To the maximum extent permitted by law, MoveXLabs' total liability is limited to the amount you paid for the app.
          </p>
        </LegalSection>

        <LegalSection title="5. Governing law & contact">
          <p>
            These terms are governed by the laws of India. For questions, contact{' '}
            <a href="mailto:mail@movexlabs.com" className="text-accent link-underline">
              mail@movexlabs.com
            </a>
            .
          </p>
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
