import { useEffect, useRef } from 'react'
import { loadGsap, loadLenis } from '../lib/motion'

export default function GlobalEffects() {
  const progressRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let cancelled = false
    let cleanupFn = () => {}

    const init = async () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const onReduceProgress = () => {
        if (!progressRef.current) return
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0
        progressRef.current.style.transform = `scaleX(${ratio})`
      }

      if (reduced) {
        window.addEventListener('scroll', onReduceProgress, { passive: true })
        onReduceProgress()
        cleanupFn = () => window.removeEventListener('scroll', onReduceProgress)
        return
      }

      const [motion, Lenis] = await Promise.all([loadGsap(), loadLenis()])
      if (cancelled || !motion || !Lenis) return

      const { gsap, ScrollTrigger } = motion
      const mm = gsap.matchMedia()
      let lenis = null
      let tickerFn = null

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 0.95
        })

        window.__movexLenis = lenis
        lenis.on('scroll', ScrollTrigger.update)

        tickerFn = (time) => {
          lenis?.raf(time * 1000)
        }
        gsap.ticker.add(tickerFn)
        gsap.ticker.lagSmoothing(0)

        if (progressRef.current) {
          gsap.to(progressRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15
            }
          })
        }

        return () => {
          if (tickerFn) {
            gsap.ticker.remove(tickerFn)
          }
          if (lenis) {
            lenis.destroy()
            lenis = null
          }
          delete window.__movexLenis
        }
      })

      cleanupFn = () => {
        mm.revert()
      }
    }

    const schedule =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => {
            init()
          }, { timeout: 600 })
        : setTimeout(() => {
            init()
          }, 120)

    return () => {
      cancelled = true
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(schedule)
      } else {
        clearTimeout(schedule)
      }
      cleanupFn()
    }
  }, [])

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
}
