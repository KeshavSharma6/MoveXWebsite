import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import logo from '../assets/logo.webp'
import { studioConfig } from '../data/studioConfig'

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studioConfig.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      if (typeof window !== 'undefined') {
        window.location.href = `mailto:${studioConfig.email}`
      }
    }
  }

  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5">
              <img
                src={logo}
                alt=""
                width="34"
                height="34"
                loading="lazy"
                decoding="async"
                className="w-8 h-8 object-contain"
              />
              <span className="display text-xl font-semibold text-white">
                Move<span className="text-accent">X</span>Labs
              </span>
            </Link>
            <p className="text-sm text-white/60 max-w-sm leading-relaxed mb-6">
              Independent mobile app development studio. We design, architect, and ship native iOS and Android products—our own apps and select founder builds—on fixed scope.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${studioConfig.email}`}
                className="btn-secondary-black px-4 py-2 rounded-lg text-xs font-mono-tech"
              >
                <Mail size={13} className="text-accent" aria-hidden="true" />
                {studioConfig.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary-black px-3.5 py-2 rounded-lg text-xs font-mono-tech"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-accent" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-white/60" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <nav aria-label="Services navigation" className="md:col-span-3">
            <p className="text-xs font-mono-tech text-white/45 mb-4">Services</p>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/finish-ai-prototype" className="hover:text-white transition-colors link-underline">
                  Finish AI Prototype
                </Link>
              </li>
              <li>
                <Link to="/react-native-development" className="hover:text-white transition-colors link-underline">
                  React Native Studio
                </Link>
              </li>
              <li>
                <Link to="/work/soquit" className="hover:text-white transition-colors link-underline">
                  SoQuit Case Study
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors link-underline">
                  Fixed Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Studio navigation" className="md:col-span-2">
            <p className="text-xs font-mono-tech text-white/45 mb-4">Studio</p>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link to="/apps" className="hover:text-white transition-colors link-underline">Apps</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors link-underline">About</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors link-underline">Journal</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors link-underline">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors link-underline">Terms of Service</Link>
              </li>
              <li>
                <Link to="/delete-account" className="hover:text-white transition-colors link-underline">Delete Account</Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-xs font-mono-tech text-white/45 mb-4">Connect</p>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={studioConfig.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  X / Twitter <ArrowUpRight size={13} className="text-white/40" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={studioConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  GitHub <ArrowUpRight size={13} className="text-white/40" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={studioConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  LinkedIn <ArrowUpRight size={13} className="text-white/40" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={studioConfig.playStoreSoquitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  SoQuit on Google Play <ArrowUpRight size={13} className="text-accent" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45 font-mono-tech">
          <p>© {new Date().getFullYear()} MoveXLabs. Built and shipped by hand.</p>
          <p className="text-white/60">Weekly TestFlight &amp; Play builds</p>
        </div>
      </div>

      {/* Architectural oversized signature wordmark */}
      <div className="select-none pointer-events-none pt-4 -mb-[3.5vw] overflow-hidden" aria-hidden="true">
        <p
          className="display font-semibold text-center whitespace-nowrap tracking-[-0.06em] leading-[0.82]"
          style={{
            fontSize: 'clamp(4.5rem, 15.8vw, 18rem)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.01) 92%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}
        >
          MOVEXLABS
        </p>
      </div>
    </footer>
  )
}
