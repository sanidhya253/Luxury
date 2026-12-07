import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Reveal animation helper. Pass a ref to a container; on scroll-into-view
 * it animates children matching `selector` (default '[data-reveal]') with
 * a staggered fade-up. Respects reduced-motion.
 *
 * Uses IntersectionObserver for reliable initial-viewport detection (so
 * sections already visible on load are revealed immediately, and sections
 * below the fold reveal when scrolled to). This avoids the common
 * ScrollTrigger issue where below-fold content stays hidden if no scroll
 * event fires.
 */
export function useRevealOnScroll(selector = '[data-reveal]') {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const items = el.querySelectorAll(selector)
    if (!items.length) return

    if (reduced) {
      items.forEach((item) => {
        item.style.opacity = '1'
        item.style.transform = 'none'
      })
      return
    }

    // Set initial hidden state via inline styles (CSS default is visible,
    // so if this JS fails the content is still readable).
    items.forEach((item) => {
      item.style.opacity = '0'
      item.style.transform = 'translateY(28px)'
      item.style.transition =
        'opacity 1s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1)'
      item.style.willChange = 'opacity, transform'
    })

    let revealed = false
    const reveal = () => {
      if (revealed) return
      revealed = true
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = '1'
          item.style.transform = 'translateY(0)'
        }, i * 80)
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -15% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [selector, reduced])

  return ref
}

/**
 * Image mask reveal — animates a clip-path on a single image element
 * when it scrolls into view. Returns a ref to attach to the image wrapper.
 */
export function useImageReveal() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const img = el.querySelector('img')
    if (!img) return

    if (reduced) {
      el.style.clipPath = 'inset(0% 0% 0% 0%)'
      img.style.transform = 'scale(1)'
      return
    }

    el.style.clipPath = 'inset(0 0 100% 0)'
    el.style.transition = 'clip-path 1.3s cubic-bezier(0.77, 0, 0.175, 1)'
    img.style.transform = 'scale(1.15)'
    img.style.transition = 'transform 1.6s cubic-bezier(0.22, 1, 0.36, 1)'

    let revealed = false
    const reveal = () => {
      if (revealed) return
      revealed = true
      el.style.clipPath = 'inset(0% 0% 0% 0%)'
      img.style.transform = 'scale(1)'
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced])

  return ref
}

/**
 * Parallax helper — applies a subtle vertical parallax to an inner element.
 * Uses GSAP ScrollTrigger (only for parallax, which needs continuous scroll
 * tracking, not just a one-shot reveal).
 */
export function useParallax(strength = 60) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const inner = el.querySelector('[data-parallax-inner]') || el
    if (!inner) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        gsap.set(inner, { y: (progress - 0.5) * strength })
      },
    })
    return () => st.kill()
  }, [strength, reduced])

  return ref
}
