import React from 'react'
import { useParallax } from '../lib/useReveal'
import {
  editorialSelection,
  hasEditorialImages,
  CATEGORY_LABELS,
} from '../lib/images'
import Placeholder from './Placeholder'
import Reveal from './Reveal'
import ImageReveal from './ImageReveal'

/**
 * "DEFINED BY DETAILS." — a curated editorial experience visually distinct
 * from the main gallery. Uses mixed image sizes, asymmetric layout,
 * captions and parallax for a magazine-feature feel.
 *
 * Images come from `editorialSelection` in images.js, which resolves the
 * `curatedEditorial` list (specific filenames from /main/ and/or /work/),
 * falling back to featured work images.
 */
export default function FeaturedWork() {
  const parallaxRef = useParallax(50)

  // Three slots for the editorial composition
  const slot1 = editorialSelection[0] || null
  const slot2 = editorialSelection[1] || null
  const slot3 = editorialSelection[2] || null

  return (
    <section
      className="relative bg-ivory pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10 lg:pb-12 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <Reveal className="flex items-center gap-4 mb-12 sm:mb-16">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne">
            04 — Beauty Editorial
          </span>
          <span className="flex-1 h-px bg-champagne/20" />
        </Reveal>

        <div className="grid grid-cols-12 gap-6 sm:gap-10 mb-16 sm:mb-20 items-end">
          <div className="col-span-12 lg:col-span-7">
            <Reveal as="h2" className="font-editorial text-ink leading-[1.02] tracking-[-0.005em] text-[clamp(2rem,5.5vw,4.5rem)]">
              Defined by
              <br />
              <span className="italic text-champagne-dark">details.</span>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <Reveal as="p" delay={0.1} className="font-body text-sm sm:text-base text-muted leading-relaxed font-light max-w-md">
              A closer look at the work — texture, light and the small
              refinements that elevate a look from makeup to artistry.
            </Reveal>
          </div>
        </div>

        {/* Editorial composition — asymmetric, mixed sizes */}
        {hasEditorialImages && editorialSelection.length >= 1 ? (
          <>
            {/* Row 1: large left + tall right with caption */}
            <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8">
              {/* Large left image */}
              <div className="col-span-12 lg:col-span-8">
                <ImageReveal className="relative w-full aspect-[16/11] img-zoom">
                  {slot1 && (
                    <img
                      src={slot1.src}
                      alt={slot1.caption || 'Featured work'}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                </ImageReveal>
                <Reveal className="mt-3 flex items-center justify-between">
                  <span className="font-editorial italic text-base text-ink/70">
                    {slot1?.caption || 'An editorial study in light'}
                  </span>
                  {slot1?.category && (
                    <span className="eyebrow-champagne">{CATEGORY_LABELS[slot1.category]}</span>
                  )}
                </Reveal>
              </div>

              {/* Tall right image with parallax */}
              <div className="col-span-12 lg:col-span-4" ref={parallaxRef}>
                <ImageReveal delay={0.1} className="relative w-full aspect-[3/4] img-zoom" data-parallax-inner>
                  {slot2 && (
                    <img
                      src={slot2.src}
                      alt={slot2.caption || 'Featured work'}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                </ImageReveal>
                <Reveal delay={0.1} className="mt-3 flex items-center justify-between">
                  <span className="font-editorial italic text-base text-ink/70">
                    {slot2?.caption || 'Detail & dimension'}
                  </span>
                  {slot2?.category && (
                    <span className="eyebrow-champagne">{CATEGORY_LABELS[slot2.category]}</span>
                  )}
                </Reveal>
              </div>
            </div>

            {/* Row 2: editorial quote + tall image — ALWAYS shown */}
            <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 mt-10 sm:mt-12">
              <div className="col-span-12 lg:col-span-7 flex items-center">
                <Reveal>
                  <span className="eyebrow-champagne mb-6 block">Editorial Note</span>
                  <p className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-ink/85 leading-snug">
                    The most beautiful looks are never loud. They are felt —
                    in the way skin catches light, in the quiet confidence
                    of a perfectly balanced detail.
                  </p>
                  <div className="hairline mt-8 max-w-sm" />
                </Reveal>
              </div>
              <div className="col-span-12 lg:col-span-5">
                {slot3 ? (
                  <ImageReveal delay={0.15} className="relative w-full aspect-[4/5] img-zoom">
                    <img
                      src={slot3.src}
                      alt={slot3.caption || 'Featured work'}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </ImageReveal>
                ) : (
                  <Placeholder variant="editorial" label="EDITORIAL · 03" />
                )}
                <Reveal delay={0.15} className="mt-3 flex items-center justify-between">
                  <span className="font-editorial italic text-base text-ink/70">
                    {slot3?.caption || 'A study in soft sculpting'}
                  </span>
                  {slot3?.category && (
                    <span className="eyebrow-champagne">{CATEGORY_LABELS[slot3.category]}</span>
                  )}
                </Reveal>
              </div>
            </div>
          </>
        ) : (
          // Empty-state: still a beautifully composed editorial section
          <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
            <div className="col-span-12 lg:col-span-8">
              <Placeholder variant="wide" label="EDITORIAL · 01" />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <Placeholder variant="portrait" label="EDITORIAL · 02" />
            </div>
            <div className="col-span-12 lg:col-span-7 flex items-center mt-8">
              <Reveal>
                <span className="eyebrow-champagne mb-6 block">Editorial Note</span>
                <p className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-ink/85 leading-snug">
                  The most beautiful looks are never loud. They are felt —
                  in the way skin catches light, in the quiet confidence
                  of a perfectly balanced detail.
                </p>
                <div className="hairline mt-8 max-w-sm" />
              </Reveal>
            </div>
            <div className="col-span-12 lg:col-span-5 mt-8">
              <Placeholder variant="editorial" label="EDITORIAL · 03" />
            </div>
          </div>
        )}

        {/* Caption row at bottom */}
       <Reveal className="mt-8 sm:mt-10 flex items-center justify-between border-t border-champagne/20 pt-5">
          <span className="font-editorial italic text-base text-muted">
            From the Tamanna editorial archive
          </span>
          <a href="#portfolio" className="link-editorial text-ink/70 hover:text-ink transition-colors">
            View Full Portfolio →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
