import React from 'react'

/**
 * Editorial placeholder shown when an image slot has no real photograph yet.
 * Designed to look like a deliberate luxury art-direction choice — never a
 * "broken image". Uses the brand palette and editorial typography so the
 * page composition stays intact until real photographs are dropped in.
 *
 * Variants:
 *  - 'portrait'  : tall vertical (personal portrait slot)
 *  - 'editorial' : medium (work / portfolio slot)
 *  - 'wide'      : wide horizontal (full-bleed slot)
 *  - 'square'    : square
 *  - 'dark'      : dark background variant
 */
export default function Placeholder({ variant = 'editorial', label = 'EDITORIAL', dark = false, className = '' }) {
  const aspect = {
    portrait: 'aspect-[3/4]',
    editorial: 'aspect-[4/5]',
    wide: 'aspect-[16/10]',
    square: 'aspect-square',
  }[variant] || 'aspect-[4/5]'

  return (
    <div
      className={`editorial-placeholder ${dark ? 'dark' : ''} ${aspect} ${className} relative flex items-center justify-center overflow-hidden`}
    >
      {/* Decorative inner border */}
      <div className="absolute inset-3 sm:inset-4 border border-champagne/25 pointer-events-none" />

      {/* Corner ticks */}
      <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-champagne/40" />
      <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-champagne/40" />
      <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-champagne/40" />
      <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-champagne/40" />

      {/* Centered label */}
      <div className="relative z-10 text-center px-4">
        <div
          className={`font-body text-[9px] sm:text-[10px] uppercase tracking-[0.45em] mb-3 ${
            dark ? 'text-champagne-light/70' : 'text-champagne-dark/70'
          }`}
        >
          {label}
        </div>
        <div
          className={`font-editorial italic text-base sm:text-lg ${
            dark ? 'text-ivory/40' : 'text-ink/30'
          }`}
        >
          portrait forthcoming
        </div>
      </div>

      {/* Soft shimmer line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-6 w-12 h-px"
        style={{ background: dark ? 'rgba(201,180,145,0.4)' : 'rgba(180,154,117,0.4)' }}
      />
    </div>
  )
}
