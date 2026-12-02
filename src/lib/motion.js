// Client-only dynamic loader for GSAP & Lenis so SSR builds cleanly
// and animation libraries stay out of the critical initial JS payload.

let gsapPromise = null
let splitPromise = null
let lenisPromise = null

export async function loadGsap({ withSplitText = false } = {}) {
  if (typeof window === 'undefined') return null

  if (!gsapPromise) {
    gsapPromise = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger')
    ]).then(([gsapMod, stMod]) => {
      const gsap = gsapMod.default || gsapMod
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default
      gsap.registerPlugin(ScrollTrigger)
      return { gsap, ScrollTrigger }
    })
  }

  const base = await gsapPromise
  if (!withSplitText) return base

  if (!splitPromise) {
    splitPromise = import('gsap/SplitText').then((splitMod) => {
      const SplitText = splitMod.SplitText || splitMod.default
      base.gsap.registerPlugin(SplitText)
      return SplitText
    })
  }

  const SplitText = await splitPromise
  return { ...base, SplitText }
}

export async function loadLenis() {
  if (typeof window === 'undefined') return null
  if (!lenisPromise) {
    lenisPromise = import('lenis').then((m) => m.default || m)
  }
  return lenisPromise
}

export function setupRevealBatch(gsap, ScrollTrigger, selector) {
  const revealItems = gsap.utils.toArray(selector)
  if (!revealItems.length) return

  gsap.set(revealItems, { y: 14 })
  const settleBatch = (batch) => {
    gsap.to(batch, {
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.05,
      overwrite: true,
      clearProps: 'transform'
    })
  }

  ScrollTrigger.batch(revealItems, {
    start: 'top 96%',
    once: true,
    onEnter: settleBatch,
    onEnterBack: settleBatch
  })
  ScrollTrigger.refresh()
}
