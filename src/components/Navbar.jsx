import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import logo from '../assets/logo.webp'

const navLinks = [
  { label: 'Apps', to: '/apps', match: '/apps' },
  { label: 'SoQuit', to: '/#work' },
  { label: 'AI Rescue', to: '/#vibe-coding' },
  { label: 'Process', to: '/#process' },
  { label: 'Pricing', to: '/#hire' },
  { label: 'About', to: '/about', match: '/about' },
  { label: 'Journal', to: '/blog', match: '/blog' }
]

export default function Navbar() {
  const location = useLocation()
  const routeKey = `${location.pathname}${location.hash}`
  const [openRouteKey, setOpenRouteKey] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const mobileOpen = openRouteKey === routeKey

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenRouteKey(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isActive = (item) => {
    if (item.match) return location.pathname === item.match
    if (item.to.startsWith('/#') && location.pathname === '/') {
      return location.hash === item.to.slice(1)
    }
    return false
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pb-6 bg-gradient-to-b from-black via-black/90 to-transparent pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-2xl border transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'bg-black/92 border-white/18 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.95)]'
            : 'bg-black/75 border-white/12'
        } backdrop-blur-xl`}
      >
        <nav aria-label="Primary Navigation" className="px-4 sm:px-5 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={logo}
              alt=""
              width="32"
              height="32"
              fetchPriority="high"
              decoding="async"
              className="w-8 h-8 object-contain"
            />
            <span className="display text-lg font-semibold tracking-tight text-white">
              Move<span className="text-accent">X</span>Labs
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => {
              const active = isActive(item)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-[13px] font-medium transition-colors duration-150 ${
                    active ? 'text-accent' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/#hire"
              className="btn-primary-amber px-4 py-2 rounded-lg text-[13px]"
            >
              Start a project
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-10 h-10 rounded-xl border border-white/15 bg-black flex items-center justify-center text-white hover:border-accent/60 transition-colors"
          >
            {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-1 bg-black rounded-b-2xl"
          >
            {navLinks.map((item) => {
              const active = isActive(item)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenRouteKey(null)}
                  className={`py-3 px-2 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                    active ? 'text-accent bg-white/[0.04]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={14} className="opacity-45" aria-hidden="true" />
                </Link>
              )
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <Link
                to="/#hire"
                onClick={() => setOpenRouteKey(null)}
                className="btn-primary-amber w-full py-3 rounded-xl text-sm"
              >
                Start a project
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
