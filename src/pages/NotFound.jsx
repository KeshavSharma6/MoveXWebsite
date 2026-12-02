import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function NotFound() {
  return (
    <div className="min-h-[82vh] bg-black text-white flex items-center justify-center px-6 pt-24">
      <div className="text-center max-w-md">
        <p
          className="display font-extrabold text-white/10 select-none mb-4 leading-none"
          style={{ fontSize: 'clamp(5rem, 15vw, 9rem)', letterSpacing: '-0.05em' }}
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="display text-3xl font-bold text-white mb-3">Route not found.</h1>
        <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-8">
          The page you asked for moved or doesn't exist. Jump back to the studio homepage or send us a quick note.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary-amber px-6 py-3 rounded-xl text-sm">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Link>
          <a href="mailto:mail@movexlabs.com" className="btn-secondary-black px-6 py-3 rounded-xl text-sm">
            Report broken link
          </a>
        </div>
      </div>
    </div>
  )
}
