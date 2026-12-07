import React, { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Full-screen lightbox for gallery images.
 * - Previous / next navigation
 * - Keyboard: Escape (close), ArrowLeft / ArrowRight (nav)
 * - Smooth open / close transitions
 * - Touch-friendly on mobile
 */
export default function Lightbox({ images, index, onClose, onNavigate }) {
  const open = index !== null && index >= 0 && index < images.length

  const goNext = useCallback(() => {
    if (!open) return
    onNavigate((index + 1) % images.length)
  }, [open, index, images.length, onNavigate])

  const goPrev = useCallback(() => {
    if (!open) return
    onNavigate((index - 1 + images.length) % images.length)
  }, [open, index, images.length, onNavigate])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, goNext, goPrev, onClose])

  // Touch swipe
  const touchStart = React.useRef(null)
  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const delta = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext()
      else goPrev()
    }
    touchStart.current = null
  }

  const current = open ? images[index] : null

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex flex-col"
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-5 text-ivory/80">
            <span className="font-body text-[10px] uppercase tracking-[0.32em]">
              {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button
              onClick={onClose}
              className="text-ivory/80 hover:text-ivory transition-colors p-2"
              aria-label="Close"
            >
              <X size={22} strokeWidth={1.4} />
            </button>
          </div>

          {/* Image stage */}
          <div
            className="flex-1 flex items-center justify-center px-4 sm:px-12 lg:px-20 pb-6 relative"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-ivory/60 hover:text-ivory p-3 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={28} strokeWidth={1.2} />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-full max-h-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={current.src}
                  alt={current.caption || 'Makeup work'}
                  className="max-h-[78vh] max-w-full w-auto object-contain"
                />
                {current.caption && (
                  <figcaption className="font-editorial italic text-ivory/80 text-base sm:text-lg mt-4 text-center">
                    {current.caption}
                  </figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-ivory/60 hover:text-ivory p-3 transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={28} strokeWidth={1.2} />
            </button>
          </div>

          {/* Bottom hint */}
          <div className="px-5 sm:px-8 py-4 text-center">
            <span className="font-body text-[10px] uppercase tracking-[0.32em] text-ivory/40">
              Use ← → keys to navigate · Esc to close
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
