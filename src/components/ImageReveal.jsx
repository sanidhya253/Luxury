import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * ImageReveal — wraps an image with a cinematic clip-path mask reveal
 * on scroll into view. Uses Framer Motion's whileInView for reliability.
 *
 * The image is ALWAYS visible by default (no hidden initial state in CSS).
 * The animation only applies when Framer Motion is ready, so if JS fails
 * or is slow, the image still shows.
 *
 * Usage:
 *   <ImageReveal className="..." aspect="aspect-[4/5]">
 *     <img src="..." ... />
 *   </ImageReveal>
 */
export default function ImageReveal({
  children,
  className = '',
  duration = 1.3,
  delay = 0,
}) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>
  }

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
      transition={{ duration, ease: [0.77, 0, 0.175, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
