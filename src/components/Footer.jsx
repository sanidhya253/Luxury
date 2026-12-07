import React from 'react'
import { Instagram, MessageCircle, Mail, ArrowUp } from 'lucide-react'
import { siteConfig, buildWhatsAppLink, isPlaceholder } from '../data/siteConfig'
import Reveal from './Reveal'

export default function Footer() {
  const waLink = buildWhatsAppLink('Hello! I would like to enquire about your makeup services.')
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative bg-charcoal text-ivory pt-20 sm:pt-28 pb-10 overflow-hidden grain"
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(180,154,117,0.10) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Closing statement */}
        <Reveal className="text-center mb-20 sm:mb-28">
          <p className="font-editorial italic text-[clamp(1.75rem,4vw,3.25rem)] text-ivory/90 leading-tight max-w-3xl mx-auto">
            {siteConfig.brand.closingStatement}
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="w-10 h-px bg-champagne/40" />
            <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne-light">
              {siteConfig.brand.name}
            </span>
            <span className="w-10 h-px bg-champagne/40" />
          </div>
        </Reveal>

        {/* Footer grid */}
        <div className="grid grid-cols-12 gap-8 sm:gap-10 pb-12 border-b border-ivory/10">
          {/* Brand */}
          <div className="col-span-12 md:col-span-4">
            <div className="flex flex-col leading-none mb-4">
              <span className="font-display text-2xl tracking-wide">{siteConfig.brand.name}</span>
              <span className="font-body text-[9px] uppercase tracking-[0.4em] text-champagne mt-1">
                {siteConfig.brand.tagline}
              </span>
            </div>
            <p className="font-body text-sm text-ivory/60 leading-relaxed max-w-xs font-light">
              A house of beauty shaped by artistry, precision and the belief
              that every face deserves to be celebrated.
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-6 md:col-span-2">
            <span className="eyebrow-champagne mb-4 block">Explore</span>
            <ul className="flex flex-col gap-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-body text-sm text-ivory/70 hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-6 md:col-span-3">
            <span className="eyebrow-champagne mb-4 block">Services</span>
            <ul className="flex flex-col gap-3">
              {siteConfig.services.slice(0, 5).map((s) => (
                <li key={s.number}>
                  <a
                    href="#services"
                    className="font-body text-sm text-ivory/70 hover:text-ivory transition-colors"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-12 md:col-span-3">
            <span className="eyebrow-champagne mb-4 block">Connect</span>
            <ul className="flex flex-col gap-3">
              {waLink && (
                <li>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-body text-sm text-ivory/70 hover:text-ivory transition-colors"
                  >
                    <MessageCircle size={14} strokeWidth={1.4} className="text-champagne" />
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <a
                  href={isPlaceholder(siteConfig.contact.instagram.url) ? undefined : siteConfig.contact.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 font-body text-sm text-ivory/70 hover:text-ivory transition-colors ${
                    isPlaceholder(siteConfig.contact.instagram.url) ? 'pointer-events-none opacity-60' : ''
                  }`}
                >
                  <Instagram size={14} strokeWidth={1.4} className="text-champagne" />
                  {siteConfig.contact.instagram.handle}
                </a>
              </li>
              <li>
                <a
                  href={isPlaceholder(siteConfig.contact.email) ? undefined : `mailto:${siteConfig.contact.email}`}
                  className={`flex items-center gap-3 font-body text-sm text-ivory/70 hover:text-ivory transition-colors ${
                    isPlaceholder(siteConfig.contact.email) ? 'pointer-events-none opacity-60' : ''
                  }`}
                >
                  <Mail size={14} strokeWidth={1.4} className="text-champagne" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="font-body text-sm text-ivory/60 pt-2">
                {siteConfig.contact.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="font-body text-[10px] uppercase tracking-[0.32em] text-ivory/40">
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="group flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.32em] text-ivory/60 hover:text-ivory transition-colors"
          >
            Back to top
            <span className="w-8 h-8 border border-ivory/30 rounded-full flex items-center justify-center group-hover:border-champagne group-hover:bg-champagne group-hover:text-charcoal transition-all duration-500">
              <ArrowUp size={12} strokeWidth={1.4} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
