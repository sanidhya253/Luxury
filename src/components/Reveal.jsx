import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Reveal — a drop-in wrapper that fades + slides its children into view
 * when they enter the viewport. Uses Framer Motion's `whileInView` which
 * is reliable for both normal scrolling AND full-page screenshots.
 *
 * Replace `<div data-reveal>` with `<Reveal>` (or `<Reveal as="h2">` etc.)
 *
 * Props:
 *  - as: element type (default 'div')
 *  - delay: stagger delay in seconds (default 0)
 *  - className: passed through
 *  - all other props passed through
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (reduced) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
