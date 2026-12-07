import React from 'react'
import Reveal from './Reveal'
import { siteConfig } from '../data/siteConfig'

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-sand py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <Reveal delay={0.1} className="flex items-center gap-4 mb-12 sm:mb-16">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne">
            03 — Services
          </span>
          <span className="flex-1 h-px bg-champagne/30" />
        </Reveal>

        <div className="grid grid-cols-12 gap-6 sm:gap-10 mb-16 sm:mb-20 items-end">
          <div className="col-span-12 lg:col-span-8">
            <Reveal
              as="h2"
              delay={0.15}
              className="font-editorial text-ink leading-[1.02] tracking-[-0.005em] text-[clamp(2rem,5.5vw,4.5rem)]"
            >
              Beauty,
              <br />
              <span className="italic text-champagne-dark">tailored to you.</span>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <Reveal
              as="p"
              delay={0.2}
              className="font-body text-sm sm:text-base text-muted leading-relaxed font-light max-w-sm lg:ml-auto"
            >
              A curated collection of services, each composed around you and
              the moment you wish to elevate.
            </Reveal>
          </div>
        </div>

        {/* Services list — editorial, numbered, with hairline separators */}
        <div className="border-t border-champagne/25">
          {siteConfig.services.map((service, i) => (
            <Reveal
              as="article"
              key={service.number}
              delay={0.1 + i * 0.05}
              className="group grid grid-cols-12 gap-4 sm:gap-6 lg:gap-10 py-8 sm:py-10 lg:py-12 border-b border-champagne/25 transition-colors duration-500 hover:bg-ivory/40"
            >
              {/* Number */}
              <div className="col-span-2 sm:col-span-1">
                <span className="font-display text-2xl sm:text-3xl text-champagne-dark">
                  {service.number}
                </span>
              </div>

              {/* Name */}
              <div className="col-span-10 sm:col-span-4 lg:col-span-4">
                <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-ink leading-tight transition-transform duration-500 group-hover:translate-x-2">
                  {service.name}
                </h3>
              </div>

              {/* Description */}
              <div className="col-span-12 sm:col-span-5 lg:col-span-5 sm:col-start-6 lg:col-start-6">
                <p className="font-body text-sm sm:text-base text-ink/70 leading-relaxed font-light">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <span className="font-body text-[10px] uppercase tracking-[0.32em] text-champagne-dark">
                    Enquire for pricing
                  </span>
                  <span className="w-6 h-px bg-champagne/40" />
                </div>
              </div>

              {/* CTA */}
              <div className="col-span-12 sm:col-span-2 lg:col-span-2 flex sm:justify-end items-start">
                <a
                  href="#contact"
                  className="link-editorial text-ink/70 hover:text-ink transition-colors"
                >
                  Enquire →
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Footer note */}
        <Reveal className="mt-14 sm:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-editorial italic text-xl sm:text-2xl text-ink/80 max-w-xl">
            Each appointment is private, considered and entirely yours.
          </p>
          <a href="#contact" className="btn-luxe">
            <span>Book An Appointment</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
