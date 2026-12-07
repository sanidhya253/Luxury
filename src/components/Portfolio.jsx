import React, { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { gsap } from 'gsap'
import { workImages, workCategories, CATEGORY_LABELS, hasWorkImages } from '../lib/images'
import { useReducedMotion } from '../lib/useReducedMotion'
import Reveal from './Reveal'
import Placeholder from './Placeholder'
import Lightbox from './Lightbox'

// Masonry pattern templates — cycle through these for visual rhythm.
// Each entry is an aspect-ratio class. Index cycles across the gallery.
const MASONRY_PATTERNS = [
  'aspect-[3/4]',     // tall portrait
  'aspect-[4/5]',     // editorial
  'aspect-square',    // square
  'aspect-[4/5]',     // editorial
  'aspect-[3/4]',     // tall
  'aspect-[4/3]',     // landscape
  'aspect-[3/4]',     // tall
  'aspect-[4/5]',     // editorial
  'aspect-[5/7]',     // tall-ish
  'aspect-square',    // square
]

export default function Portfolio() {
  const reduced = useReducedMotion()
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const gridRef = useRef(null)

  // Build the list of available filters (All + configured categories that have images)
  const filters = useMemo(() => {
    const list = [{ key: 'all', label: 'All Work' }]
    workCategories.forEach((cat) => {
      list.push({ key: cat, label: CATEGORY_LABELS[cat] })
    })
    return list
  }, [])

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') return workImages
    return workImages.filter((i) => i.category === activeFilter)
  }, [activeFilter])

  // Animate filter transition with a quick fade-out / fade-in
  useEffect(() => {
    if (reduced || !gridRef.current) return
    gsap.fromTo(
      gridRef.current.querySelectorAll('[data-grid-item]'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.04 }
    )
  }, [activeFilter, reduced, filteredImages.length])

  return (
    <section
      id="portfolio"
      className="relative bg-ivory pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 lg:pb-32 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <Reveal delay={0.1} className="flex items-center gap-4 mb-8 sm:mb-10">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne">
            02 — The Portfolio
          </span>
          <span className="flex-1 h-px bg-champagne/20" />
        </Reveal>

        <div className="grid grid-cols-12 gap-6 sm:gap-10 mb-8 sm:mb-10 items-end">
          <div className="col-span-12 lg:col-span-8">
            <Reveal
              as="h2"
              delay={0.15}
              className="font-editorial text-ink leading-[1.02] tracking-[-0.005em] text-[clamp(2rem,5.5vw,4.5rem)]"
            >
              The art of
              <br />
              <span className="italic text-champagne-dark">transformation.</span>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <Reveal
              as="p"
              delay={0.2}
              className="font-body text-sm sm:text-base text-muted leading-relaxed font-light max-w-sm lg:ml-auto"
            >
              Every detail tells a story. Explore a collection of looks created
              with passion, precision and an eye for beauty.
            </Reveal>
          </div>
        </div>

        {/* Filter bar */}
        {hasWorkImages && filters.length > 1 && (
          <Reveal
            delay={0.25}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-8 sm:mb-10 pb-4 border-b border-champagne/15 no-scrollbar overflow-x-auto"
          >
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`relative font-body text-[11px] uppercase tracking-[0.28em] pb-1 transition-colors duration-300 whitespace-nowrap font-medium ${
                  activeFilter === f.key
                    ? 'text-ink'
                    : 'text-ink/55 hover:text-ink'
                }`}
              >
                {f.label}
                {activeFilter === f.key && (
                  <motion.span
                    layoutId="filter-underline"
                    className="absolute left-0 right-0 -bottom-px h-px bg-champagne"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <span className="ml-auto font-body text-[10px] uppercase tracking-[0.28em] text-muted/70 hidden sm:inline">
              {filteredImages.length} {filteredImages.length === 1 ? 'piece' : 'pieces'}
            </span>
          </Reveal>
        )}

        {/* Gallery — masonry via CSS columns for true mixed proportions */}
        {hasWorkImages ? (
          <div ref={gridRef} className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 [column-fill:_balance]">
            <LayoutGroup>
              <AnimatePresence mode="popLayout">
                {filteredImages.map((img, i) => {
                  const aspect = MASONRY_PATTERNS[i % MASONRY_PATTERNS.length]
                  return (
                    <motion.figure
                      key={img.src}
                      data-grid-item
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setLightboxIndex(i)}
                      className={`img-zoom relative w-full mb-4 sm:mb-6 ${aspect} cursor-pointer break-inside-avoid block`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption || 'Makeup work'}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-charcoal/0 hover:bg-charcoal/25 transition-colors duration-500 flex items-end p-5">
                        <div className="opacity-0 hover:opacity-100 translate-y-3 hover:translate-y-0 transition-all duration-500">
                          {img.category && (
                            <span className="font-body text-[9px] uppercase tracking-[0.32em] text-ivory/80 block mb-1">
                              {CATEGORY_LABELS[img.category]}
                            </span>
                          )}
                          {img.caption && (
                            <span className="font-editorial italic text-ivory text-lg">
                              {img.caption}
                            </span>
                          )}
                          {!img.caption && (
                            <span className="font-editorial italic text-ivory/80 text-base">
                              View editorial
                            </span>
                          )}
                        </div>
                      </div>
                      {/* Featured marker */}
                      {img.featured && (
                        <span className="absolute top-3 right-3 font-body text-[8px] uppercase tracking-[0.3em] text-ivory bg-champagne/80 px-2 py-1">
                          Featured
                        </span>
                      )}
                    </motion.figure>
                  )
                })}
              </AnimatePresence>
            </LayoutGroup>
          </div>
        ) : (
          // Empty-state: editorial placeholders so the section composition stays intact
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <Placeholder
                  variant={i % 3 === 0 ? 'portrait' : i % 3 === 1 ? 'square' : 'editorial'}
                  label={`WORK · ${String(i + 1).padStart(2, '0')}`}
                />
              </Reveal>
            ))}
          </div>
        )}

        {/* Helper note for the site owner (subtle, only when no work images yet) */}
        {!hasWorkImages && (
          <Reveal as="p" className="font-editorial italic text-muted text-base mt-10 text-center max-w-xl mx-auto">
            Drop photographs into the <span className="font-body not-italic text-[11px] tracking-[0.2em] text-champagne">/work/</span> folder and rebuild —
            they will appear here automatically, beautifully composed.
          </Reveal>
        )}
      </div>

      <Lightbox
        images={filteredImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  )
}
