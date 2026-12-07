import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = (e, href) => {
    setMenuOpen(false)
    // Allow the smooth-scroll handler in useSmoothScroll to take over for hash links
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-ivory/85 backdrop-blur-md border-b border-champagne/15 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            className={`group flex flex-col leading-none transition-colors duration-500 ${
              scrolled ? 'text-ink' : 'text-ink'
            }`}
          >
            <span className="font-display text-xl sm:text-2xl tracking-wide">
              {siteConfig.brand.name}
            </span>
            <span className="font-body text-[9px] uppercase tracking-[0.4em] text-champagne-dark mt-1 font-medium">
              {siteConfig.brand.tagline}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-editorial text-ink/80 hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-luxe !py-3 !px-6 !text-[10px]"
            >
              <span>Book Now</span>
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-ink p-1"
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-ivory lg:hidden"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 py-6">
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-wide text-ink">
                  {siteConfig.brand.name}
                </span>
                <span className="font-body text-[9px] uppercase tracking-[0.4em] text-champagne mt-1">
                  {siteConfig.brand.tagline}
                </span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-ink p-1"
                aria-label="Close menu"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <nav className="flex flex-col px-5 sm:px-8 mt-8">
              {siteConfig.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="font-editorial text-4xl sm:text-5xl text-ink py-4 border-b border-champagne/15 flex items-baseline gap-4"
                >
                  <span className="font-body text-[10px] uppercase tracking-[0.3em] text-champagne">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="italic">{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + siteConfig.nav.length * 0.06 + 0.1, duration: 0.6 }}
              className="px-5 sm:px-8 mt-10"
            >
              <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-luxe w-full">
                <span>Book An Appointment</span>
              </a>
              <p className="font-body text-xs text-muted mt-6 leading-relaxed">
                {siteConfig.contact.location}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
