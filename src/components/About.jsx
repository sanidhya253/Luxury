import React from 'react'
import { aboutPortrait, hasMainImages, mainImages } from '../lib/images'
import { siteConfig } from '../data/siteConfig'
import Placeholder from './Placeholder'
import Reveal from './Reveal'
import ImageReveal from './ImageReveal'

export default function About() {
  // Secondary portrait (a different one if available)
  const secondaryPortrait =
    mainImages.find((i) => i.role === 'about') ||
    mainImages[2] ||
    mainImages[1] ||
    null

  return (
    <section
      id="about"
      className="relative bg-ivory py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Section eyebrow */}
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex items-center gap-4 mb-14 sm:mb-20">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne">
            01 — The Artist
          </span>
          <span className="flex-1 h-px bg-champagne/20" />
        </Reveal>
      </div>

      {/* Asymmetrical editorial layout */}
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center">
          {/* Portrait — large, offset */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <ImageReveal className="w-full aspect-[4/5] max-w-[460px]">
              {hasMainImages && aboutPortrait ? (
                <img
                  src={aboutPortrait.src}
                  alt="The makeup artist"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <Placeholder variant="editorial" label="ARTIST PORTRAIT" />
              )}
            </ImageReveal>

            {/* Floating caption */}
            <Reveal className="mt-5 flex items-center justify-between max-w-[460px]">
              <span className="font-editorial italic text-base text-ink/70">
                {siteConfig.artist.name !== '【Artist Name】'
                  ? siteConfig.artist.name
                  : 'The Artist'}
              </span>
              <span className="eyebrow">Portrait</span>
            </Reveal>
          </div>

          {/* Text column */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 flex flex-col">
            <Reveal as="h2" className="font-editorial text-ink leading-[1.02] tracking-[-0.005em] text-[clamp(2rem,5vw,4rem)]">
              The art behind
              <br />
              <span className="italic text-champagne-dark">the beauty.</span>
            </Reveal>

            <Reveal as="p" delay={0.1} className="font-body text-base sm:text-lg text-ink/80 mt-8 leading-relaxed font-light max-w-xl">
              {siteConfig.artist.intro}
            </Reveal>

            <Reveal delay={0.15} className="hairline my-10 max-w-md" />

            <Reveal as="p" delay={0.2} className="font-editorial italic text-2xl sm:text-3xl text-ink leading-snug max-w-md">
              “{siteConfig.artist.secondaryStatement}”
            </Reveal>

            <Reveal delay={0.25} className="mt-10 sm:mt-12">
              <a href="#portfolio" className="btn-luxe">
                <span>Discover My Story</span>
              </a>
            </Reveal>

            {/* Subtle stats / philosophy row */}
            <Reveal delay={0.3} className="grid grid-cols-3 gap-4 sm:gap-6 mt-14 max-w-md">
              {[
                { k: 'Bespoke', v: 'Looks' },
                { k: 'Editorial', v: 'Approach' },
                { k: 'Timeless', v: 'Beauty' },
              ].map((s) => (
                <div key={s.k} className="border-l border-champagne/30 pl-3 sm:pl-4">
                  <div className="font-editorial text-xl sm:text-2xl text-ink">{s.k}</div>
                  <div className="font-body text-[10px] uppercase tracking-[0.28em] text-muted mt-1">
                    {s.v}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Secondary portrait strip — only if we have ≥2 main images */}
        {mainImages.length >= 2 && secondaryPortrait && (
          <div className="grid grid-cols-12 gap-6 sm:gap-10 lg:gap-16 mt-20 sm:mt-28 items-center">
            <div className="col-span-12 lg:col-span-7 order-2 lg:order-1">
              <Reveal as="p" className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-ink/85 leading-snug max-w-2xl">
                Every brushstroke is an act of attention — a quiet conversation
                between light, skin and the story you wish to tell.
              </Reveal>
              <Reveal delay={0.1} className="hairline mt-10 max-w-sm" />
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9 order-1 lg:order-2">
              <div className="relative w-full aspect-[3/4] max-w-[460px] overflow-hidden img-zoom">
                <img
                  src={secondaryPortrait.src}
                  alt="The artist at work"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
