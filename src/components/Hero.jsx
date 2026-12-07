import React, { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { heroPortrait, hasMainImages } from '../lib/images'
import Placeholder from './Placeholder'

// Framer Motion variants — robust against StrictMode double-mount,
// reduced motion, and JS failures (elements render visible by default
// via the `animate` state; `initial` only applies briefly).
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const lineVariant = {
  hidden: { y: '110%' },
  show: {
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeUp = {
  hidden: { y: 16, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const portraitVariant = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: {
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 1.4, ease: [0.77, 0, 0.175, 1] },
  },
}

export default function Hero() {
  const reduced = useReducedMotion()
  const portraitRef = useRef(null)

  // When reduced motion is preferred, skip the hidden initial state
  const initial = reduced ? false : 'hidden'
  const animate = 'show'

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full bg-ivory overflow-hidden grain"
    >
      {/* Decorative editorial grid lines */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-[8%] top-0 bottom-0 w-px bg-champagne/10 hidden md:block" />
        <div className="absolute right-[8%] top-0 bottom-0 w-px bg-champagne/10 hidden md:block" />
      </div>

      <motion.div
        initial={initial}
        animate={animate}
        variants={container}
        className="relative max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-32 pb-10 min-h-[100svh] flex flex-col"
      >
        {/* Top editorial labels */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-5 mb-8 sm:mb-12">
          {['Makeup Artistry', 'Beauty', 'Elegance'].map((label, i) => (
            <motion.span
              key={label}
              variants={fadeUp}
              className="font-body text-[10px] sm:text-[11px] uppercase tracking-[0.28em] sm:tracking-[0.32em] font-medium text-champagne-dark flex items-center gap-x-3 sm:gap-5 whitespace-nowrap"
            >
              {i > 0 && <span className="hidden sm:inline-block w-6 h-px bg-champagne/50" />}
              {label}
            </motion.span>
          ))}
        </div>

        {/* Main hero composition — asymmetrical */}
        <div className="grid grid-cols-12 gap-5 sm:gap-8 lg:gap-10 flex-1 items-stretch">
          {/* Headline column — first on mobile, left on desktop */}
          <div className="col-span-12 lg:col-span-7 flex flex-col justify-center order-1 lg:order-1">
            <h1 className="font-editorial text-ink leading-[0.95] tracking-[-0.01em]">
              <span className="block overflow-hidden">
                <motion.span variants={lineVariant} className="block text-[clamp(2.5rem,8vw,7.5rem)] font-light">
                  Beauty,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={lineVariant} className="block text-[clamp(2.5rem,8vw,7.5rem)] italic font-light text-champagne-dark">
                  in its most
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={lineVariant} className="block text-[clamp(2.5rem,8vw,7.5rem)] font-medium">
                  beautiful form.
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="font-body text-sm sm:text-base text-ink-soft max-w-md mt-6 sm:mt-9 leading-relaxed font-light"
            >
              Where artistry meets elegance. Discover a world of beauty shaped by
              creativity, precision and individuality.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7 sm:mt-11"
            >
              <a href="#portfolio" className="btn-luxe">
                <span>Explore My World</span>
              </a>
              <a href="#contact" className="btn-luxe">
                <span>Book An Appointment</span>
              </a>
            </motion.div>
          </div>

          {/* Portrait column — below headline on mobile, right on desktop */}
          <div className="col-span-12 lg:col-span-5 order-2 lg:order-2 flex items-center lg:items-end">
            <motion.div
              ref={portraitRef}
              variants={portraitVariant}
              className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto lg:ml-auto lg:mr-0 aspect-[4/5] sm:aspect-[3/4] overflow-hidden"
            >
              {hasMainImages && heroPortrait ? (
                <>
                  <img
                    src={heroPortrait.src}
                    alt="Makeup artist portrait"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                  {/* Soft tonal gradient for editorial mood */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent pointer-events-none" />
                </>
              ) : (
                <Placeholder variant="editorial" label="ARTIST PORTRAIT" />
              )}

              {/* Editorial caption tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory">
                <span className="font-body text-[9px] uppercase tracking-[0.32em] opacity-90">
                  The Artist
                </span>
                <span className="font-editorial italic text-sm opacity-95">
                  est. beauty
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeUp}
          className="hidden sm:flex items-center justify-between mt-6 pt-6 border-t border-champagne/25"
        >
          <a
            href="#about"
            className="group flex items-center gap-3 text-ink hover:text-champagne-dark transition-colors"
          >
            <motion.span
              animate={reduced ? {} : { y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown size={14} strokeWidth={1.4} />
            </motion.span>
            <span className="font-body text-[10px] uppercase tracking-[0.32em] font-medium">
              Scroll to discover
            </span>
          </a>
          <span className="font-editorial italic text-sm text-muted">
            — A study in elegance
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
