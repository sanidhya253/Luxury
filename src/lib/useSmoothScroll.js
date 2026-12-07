import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sets up Lenis smooth scrolling + syncs it with GSAP ScrollTrigger.
 * Returns nothing; call this once at the app root.
 * Respects prefers-reduced-motion (skips Lenis, keeps ScrollTrigger).
 */
export function useSmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      // No smooth scroll; ScrollTrigger still works with native scroll.
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Refresh ScrollTrigger after a short delay so layout-dependent
    // triggers (images, fonts) measure correctly.
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400)

    // Smooth-scroll to hash links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (!target) return
      const id = target.getAttribute('href')
      if (!id || id === '#') return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -10, duration: 1.4 })
    }
    document.addEventListener('click', handleAnchorClick)

    return () => {
      clearTimeout(refreshTimer)
      gsap.ticker.remove(raf)
      lenis.destroy()
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [reduced])
}
