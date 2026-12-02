import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { blogCategories, blogPosts } from '../data/blogPosts'
import { loadGsap } from '../lib/motion'

export default function Blog() {
  const rootRef = useRef(null)
  const { slug } = useParams()
  const [filter, setFilter] = useState('All')

  const activePost = slug ? blogPosts.find((p) => p.id === slug) : null
  const filteredPosts = filter === 'All' ? blogPosts : blogPosts.filter((p) => p.cat === filter)
  const featuredPost = blogPosts[0]

  useEffect(() => {
    if (typeof window === 'undefined') return
    let cancelled = false
    let revertFn = () => {}

    const run = async () => {
      const motion = await loadGsap()
      if (cancelled || !motion) return
      const { gsap } = motion
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.blog-hero-anim', {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.06,
          clearProps: 'transform,opacity'
        })
      }, rootRef)
      revertFn = () => mm.revert()
    }

    run()
    return () => {
      cancelled = true
      revertFn()
    }
  }, [slug])

  // Dedicated article route view (/blog/:slug) for clean SEO indexing and sharing
  if (slug && !activePost) {
    return (
      <div className="bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="display text-3xl font-semibold text-white mb-4">Essay not found.</h1>
          <p className="text-sm text-white/60 mb-8">
            The studio note you requested has moved or doesn't exist.
          </p>
          <Link to="/blog" className="btn-secondary-black px-5 py-2.5 rounded-xl text-xs">
            <ArrowLeft size={14} aria-hidden="true" />
            All studio notes
          </Link>
        </div>
      </div>
    )
  }

  if (activePost) {
    const related = blogPosts.filter((p) => p.id !== activePost.id).slice(0, 2)
    return (
      <article ref={rootRef} className="bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/60 hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to all notes
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-white/50 mb-5">
            <span className="text-accent">{activePost.cat}</span>
            <span>·</span>
            <span>{activePost.date}</span>
            <span>·</span>
            <span>{activePost.read}</span>
          </div>

          <h1
            className="blog-hero-anim display font-semibold text-white leading-[1.06] mb-8"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.3rem)' }}
          >
            {activePost.title}
          </h1>

          <p className="text-lg text-white/80 leading-relaxed pb-8 mb-8 border-b border-white/10">
            {activePost.excerpt}
          </p>

          <div className="space-y-6 text-base text-white/75 leading-[1.8]">
            {activePost.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-white/12 bg-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">Shipping a mobile build soon?</p>
              <p className="text-xs text-white/55 mt-1">
                We run this exact stack on fixed scope with weekly Friday TestFlight builds.
              </p>
            </div>
            <Link to="/#hire" className="btn-primary-amber px-5 py-2.5 rounded-xl text-xs shrink-0">
              Start your brief <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-white/10">
              <p className="font-mono-tech text-xs text-white/45 mb-6">More from the studio</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {related.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="rounded-2xl border border-white/12 p-5 hover:border-white/30 transition-colors"
                  >
                    <p className="font-mono-tech text-[11px] text-accent mb-2">
                      {post.cat} · {post.date}
                    </p>
                    <h2 className="text-base font-semibold text-white">{post.title}</h2>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    )
  }

  return (
    <div ref={rootRef} className="bg-black text-white pt-32 sm:pt-36 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14">
          <h1
            className="blog-hero-anim display font-semibold text-white leading-[1.02]"
            style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.5rem)' }}
          >
            How we build, written{' '}
            <span className="text-accent">in the open.</span>
          </h1>
          <p className="blog-hero-anim text-base sm:text-lg text-white/65 mt-5 leading-relaxed">
            Practical engineering notes from shipping SoQuit and production React Native client apps.
          </p>
        </div>

        {/* Clean underlined category filter */}
        <div className="flex flex-wrap gap-6 mb-10 border-b border-white/10 pb-3">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`pb-2 -mb-[13px] text-xs font-mono-tech border-b-2 transition-colors ${
                filter === cat
                  ? 'border-accent text-accent font-semibold'
                  : 'border-transparent text-white/55 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Essay */}
        {(filter === 'All' || filter === 'Engineering') && (
          <Link
            to={`/blog/${featuredPost.id}`}
            className="block rounded-2xl border border-accent/45 bg-black p-7 sm:p-10 mb-8 hover:border-accent transition-colors group"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs mb-4">
              <span className="text-accent font-semibold">Featured</span>
              <span className="text-white/35">·</span>
              <span className="text-white/70">{featuredPost.cat}</span>
              <span className="text-white/35">·</span>
              <span className="text-white/50">{featuredPost.date}</span>
              <span className="text-white/35">·</span>
              <span className="text-white/50">{featuredPost.read}</span>
            </div>
            <h2 className="display text-2xl sm:text-4xl font-semibold text-white mb-4 group-hover:text-accent transition-colors">
              {featuredPost.title}
            </h2>
            <p className="text-sm sm:text-base text-white/65 max-w-3xl leading-relaxed mb-6">
              {featuredPost.excerpt}
            </p>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
              <BookOpen size={14} aria-hidden="true" />
              Read essay
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </Link>
        )}

        {/* Essays grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredPosts
            .filter((p) => !(filter === 'All' && p.featured))
            .map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="rounded-2xl border border-white/12 bg-black p-6 sm:p-7 flex flex-col justify-between hover:border-white/30 transition-colors group"
              >
                <div>
                  <div className="flex items-center gap-2.5 font-mono-tech text-[11px] text-white/45 mb-4">
                    <span className="text-accent">{post.cat}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.read}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">{post.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 group-hover:text-accent">
                  Read note <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
        </div>

        <div className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            Have an engineering question about your app's stack or App Store launch?
          </p>
          <Link to="/#hire" className="btn-primary-amber px-5 py-2.5 rounded-xl text-xs">
            Talk to the studio <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
