import { Suspense, lazy, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MobileWidget } from '../components/MobileWidget'
import HeroAntigravityMesh from '../components/HeroAntigravityMesh'
import { heroMobileWidgets } from '../data/showcaseMedia'
import { loadGsap } from '../lib/motion'

const LazyHomeBelowFold = lazy(() => import('../components/HomeBelowFold'))

export default function Home({ ssrBelowFold = null }) {
  const rootRef = useRef(null)
  const heroTitleRef = useRef(null)
  const heroStageRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let cancelled = false
    let revertFn = () => {}

    const runHeroMotion = async () => {
      const motion = await loadGsap({ withSplitText: true })
      if (cancelled || !motion) return
      const { gsap, SplitText } = motion
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (heroTitleRef.current && SplitText) {
          const splitHero = SplitText.create(heroTitleRef.current, {
            type: 'words',
            wordsClass: 'inline-block'
          })
          gsap.from(splitHero.words, {
            y: 18,
            opacity: 0,
            duration: 0.85,
            ease: 'expo.out',
            stagger: 0.045,
            clearProps: 'transform,opacity'
          })
        }

        gsap.from('.hero-copy-fade', {
          y: 14,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.14,
          clearProps: 'transform,opacity'
        })

        if (heroStageRef.current) {
          const widgets = heroStageRef.current.querySelectorAll('.hero-widget-slot')
          gsap.from(widgets, {
            y: 44,
            opacity: 0,
            duration: 1.0,
            ease: 'expo.out',
            stagger: 0.07,
            delay: 0.22,
            clearProps: 'opacity'
          })

          const leftWidget = heroStageRef.current.querySelector('.hero-widget-left')
          const rightWidget = heroStageRef.current.querySelector('.hero-widget-right')
          const centerWidget = heroStageRef.current.querySelector('.hero-widget-center')

          if (leftWidget && rightWidget && centerWidget) {
            gsap.to(leftWidget, {
              y: -28,
              rotation: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroStageRef.current,
                start: 'top 70%',
                end: 'bottom top',
                scrub: 0.6
              }
            })
            gsap.to(centerWidget, {
              y: -44,
              ease: 'none',
              scrollTrigger: {
                trigger: heroStageRef.current,
                start: 'top 70%',
                end: 'bottom top',
                scrub: 0.6
              }
            })
            gsap.to(rightWidget, {
              y: -28,
              rotation: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroStageRef.current,
                start: 'top 70%',
                end: 'bottom top',
                scrub: 0.6
              }
            })
          }
        }
      })

      revertFn = () => mm.revert()
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(runHeroMotion)
    } else {
      runHeroMotion()
    }

    return () => {
      cancelled = true
      revertFn()
    }
  }, [])

  return (
    <div ref={rootRef} className="bg-black text-white">
      {/* 1. HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-0 px-6 overflow-hidden border-b border-white/10 bg-black">
        <HeroAntigravityMesh />

        <div className="relative z-10 max-w-4xl mx-auto text-center pt-2 sm:pt-4 pb-8 sm:pb-10">
          <h1
            ref={heroTitleRef}
            className="display font-semibold text-white leading-[1.02] tracking-[-0.035em]"
            style={{ fontSize: 'clamp(2.25rem, 5.3vw, 4.45rem)' }}
          >
            Mobile apps built to feel native—
            <span className="text-accent">shipped on schedule.</span>
          </h1>

          <p className="hero-copy-fade text-sm sm:text-base text-white/70 max-w-xl mx-auto mt-4 leading-relaxed">
            You bring a napkin sketch or a stuck 80% AI prototype. We design every screen for thumbs, engineer React Native plus native Swift/Kotlin, and drop a live build on your phone every Friday.
          </p>

          <div className="hero-copy-fade flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <Link to="/#hire" className="btn-primary-amber w-full sm:w-auto px-6 py-3 rounded-xl text-sm">
              Get a fixed quote
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link to="/#work" className="btn-secondary-black w-full sm:w-auto px-6 py-3 rounded-xl text-sm">
              See what we ship
            </Link>
          </div>
        </div>

        <div ref={heroStageRef} className="relative z-10 hero-stage-light max-w-5xl w-full mx-auto -mb-16 sm:-mb-24">
          <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-7 items-end overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-6 md:pb-0 -mx-2 px-2">
            <div className="hero-widget-slot hero-widget-left shrink-0 w-[238px] sm:w-[260px] md:w-full snap-center md:-rotate-3 md:translate-y-4">
              <MobileWidget item={heroMobileWidgets[0]} />
            </div>

            <div className="hero-widget-slot hero-widget-center shrink-0 w-[252px] sm:w-[276px] md:w-full snap-center z-10">
              <MobileWidget item={heroMobileWidgets[1]} featured priority />
            </div>

            <div className="hero-widget-slot hero-widget-right shrink-0 w-[238px] sm:w-[260px] md:w-full snap-center md:rotate-3 md:translate-y-4">
              <MobileWidget item={heroMobileWidgets[2]} />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        {ssrBelowFold ?? <LazyHomeBelowFold />}
      </Suspense>
    </div>
  )
}
