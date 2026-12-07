import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/**
 * Visually dramatic full-width statement section on a charcoal background.
 * Word-by-word reveal triggered on scroll. Includes a subtle horizontal
 * marquee of editorial labels above and below for art-directed rhythm.
 */
export default function EditorialStatement() {
  const rootRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = rootRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('[data-word]')
      gsap.set(words, { opacity: 0.12, y: 8 })

      ScrollTrigger.create({
        trigger: el,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress
          // Reveal words progressively based on scroll progress
          words.forEach((w, i) => {
            const wordProgress = Math.max(0, Math.min(1, p * words.length - i))
            gsap.set(w, {
              opacity: 0.12 + wordProgress * 0.88,
              y: (1 - wordProgress) * 8,
            })
          })
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [reduced])

  const statement = [
    'Beauty', 'is', 'not', 'about', 'changing', 'who', 'you', 'are.',
    'It’s', 'about', 'celebrating', 'everything', 'you', 'already', 'are.'
  ]

  return (
    <section
      ref={rootRef}
      className="relative bg-charcoal text-ivory py-28 sm:py-40 lg:py-52 overflow-hidden grain"
    >
      {/* Soft ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(180,154,117,0.12) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(180,154,117,0.08) 0%, transparent 55%)',
        }}
      />

      {/* Top marquee */}
      <div className="relative overflow-hidden mb-16 sm:mb-24 opacity-50">
        <div className="marquee-track font-body text-[10px] uppercase tracking-[0.4em] text-champagne-light">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="inline-flex">
              {['Editorial', 'Artistry', 'Bridal', 'Glamour', 'Natural', 'Timeless', 'Cinematic'].map((w) => (
                <span key={w} className="mx-8 inline-flex items-center gap-8">
                  {w}
                  <span className="inline-block w-1 h-1 rounded-full bg-champagne" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Main statement */}
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <p className="font-editorial leading-[1.15] tracking-[-0.005em] text-[clamp(1.75rem,4.5vw,4rem)]">
          {statement.map((word, i) => (
            <span
              key={i}
              data-word
              className="inline-block mr-[0.25em]"
            >
              {word === 'are.' || word === 'It’s' || word === 'you' ? (
                <span className="italic text-champagne-light">{word}</span>
              ) : (
                word
              )}
            </span>
          ))}
        </p>

        <div className="mt-16 sm:mt-20 flex items-center justify-center gap-4 opacity-70">
          <span className="w-10 h-px bg-champagne/40" />
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne-light">
            The Maison Beauté Philosophy
          </span>
          <span className="w-10 h-px bg-champagne/40" />
        </div>
      </div>

      {/* Bottom marquee (reverse direction via animation-delay trick — using same animation) */}
      <div className="relative overflow-hidden mt-16 sm:mt-24 opacity-50">
        <div className="marquee-track font-body text-[10px] uppercase tracking-[0.4em] text-champagne-light" style={{ animationDirection: 'reverse' }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="inline-flex">
              {['Bespoke', 'Refined', 'Luminous', 'Sculpted', 'Soft', 'Editorial', 'Unforgettable'].map((w) => (
                <span key={w} className="mx-8 inline-flex items-center gap-8">
                  {w}
                  <span className="inline-block w-1 h-1 rounded-full bg-champagne" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
