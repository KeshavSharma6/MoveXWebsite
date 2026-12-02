import { Link } from 'react-router-dom'
import { ArrowLeft, Mail } from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Open the app',
    body: 'Launch SoQuit on your Android device.'
  },
  {
    step: '02',
    title: 'Go to Settings',
    body: 'Tap the menu icon in the top-right corner and select "Settings".'
  },
  {
    step: '03',
    title: 'Select Delete Account',
    body: 'Scroll to the bottom of Settings and tap "Delete Account". You will be asked to confirm.'
  },
  {
    step: '04',
    title: 'Confirm deletion',
    body: 'Enter the confirmation phrase and tap Delete. Associated account records are permanently removed within 30 days.'
  }
]

export function DeleteAccount() {
  return (
    <div className="min-h-screen bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12">
          <h1 className="display text-4xl font-bold text-white mb-4">Delete your account</h1>
          <p className="text-sm sm:text-base text-white/65 leading-relaxed">
            You can remove your SoQuit account and associated data directly inside the app. This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="space-y-0 mb-14">
          {steps.map((s, i) => (
            <div key={s.step} className="flex gap-6 pb-8 relative">
              {i < steps.length - 1 && (
                <div className="absolute left-[17px] top-10 bottom-0 w-px bg-white/12" aria-hidden="true" />
              )}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-mono-tech text-xs font-semibold shrink-0 border ${
                  i === steps.length - 1
                    ? 'bg-accent text-black border-accent'
                    : 'bg-black text-white/60 border-white/18'
                }`}
              >
                {s.step}
              </div>
              <div className="pt-1">
                <h2 className="text-sm font-semibold text-white mb-1">{s.title}</h2>
                <p className="text-sm text-white/60 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-6 border border-white/12 bg-black mb-10">
          <h3 className="text-sm font-semibold text-white mb-3">What gets deleted</h3>
          <ul className="space-y-2 text-sm text-white/60">
            {[
              'Your progress and streak data',
              'Craving logs and notes',
              'App settings and preferences',
              'Any locally stored data on your device'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-8 border-t border-white/10">
          <p className="text-sm text-white/60 mb-4">
            Can't find the option inside the app or need manual confirmation?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:mail@movexlabs.com?subject=Account%20Deletion%20Request"
              className="btn-primary-amber px-5 py-2.5 rounded-xl text-xs"
            >
              <Mail size={14} aria-hidden="true" />
              Email mail@movexlabs.com
            </a>
            <Link to="/" className="btn-secondary-black px-5 py-2.5 rounded-xl text-xs">
              <ArrowLeft size={14} aria-hidden="true" />
              Back to home
            </Link>
          </div>
          <p className="text-xs text-white/45 font-mono-tech mt-4">
            Requests are processed within 5 business days.
          </p>
        </div>
      </div>
    </div>
  )
}
