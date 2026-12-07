/**
 * ============================================================================
 * SITE CONFIGURATION
 * ============================================================================
 *
 * Edit this file to configure the artist's brand, contact details and
 * services. Everything the user sees is driven from here.
 *
 * Replace the placeholder values (marked with 【…】) with real information.
 * The website ships with clearly identifiable placeholders so you always
 * know exactly what to fill in.
 * ============================================================================
 */

export const siteConfig = {
  // ---------- Brand identity ----------
  brand: {
    name: 'TAMANNA',
    shortName: 'T.',
    tagline: 'Makeup Artistry',
    closingStatement: 'MADE WITH ARTISTRY. REMEMBERED FOR BEAUTY.',
  },

  // ---------- Artist ----------
  artist: {
    // Replace with the real artist name when known
    name: '【Artist Name】',
    intro:
      'Every face tells a story. My approach to makeup is about celebrating individuality, enhancing natural beauty and creating looks that feel effortlessly elegant.',
    secondaryStatement: 'Not just makeup. An expression of individuality.',
    // Do not invent experience, qualifications, certifications, awards.
    // Leave these empty arrays if none have been provided.
    credentials: [],
  },

  // ---------- Contact & booking ----------
  // Replace the placeholder values with real information.
  contact: {
    // International format, digits only, for wa.me links. e.g. '9779801234567'
    whatsapp: '+977-9813456110',
    // Pretty-printed WhatsApp number for display
    whatsappDisplay: '+977-9813456110',
    instagram: {
      handle: '@tamanname_makeup',
      url: 'https://instagram.com/tamanname_makeup',
    },
    email: 'hello@yourdomain.com',
    phone: '+977-9813456110',
    location: 'Kathmandu, Nepal',
    // Optional service area note
    serviceArea: 'Available on location & in-studio',
  },

  // ---------- Navigation ----------
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],

  // ---------- Services ----------
  // No invented prices. Each service shows "ENQUIRE FOR PRICING" by default.
  services: [
    {
      number: '01',
      name: 'Bridal Makeup',
      description:
        'A timeless look crafted for your wedding day — soft luminous skin, delicately defined eyes and a finish that lasts from vows to last dance.',
    },
    {
      number: '02',
      name: 'Engagement Makeup',
      description:
        'Romantic and radiant. A refined glow designed to feel as effortless and intimate as the moment itself.',
    },
    {
      number: '03',
      name: 'Reception Makeup',
      description:
        'Statement-making elegance for your celebration. Richer tones, sculpted light and a finish that photographs beautifully under every light.',
    },
    {
      number: '04',
      name: 'Party Makeup',
      description:
        'Glamour with personality. Bold or understated, sculpted to you and built to carry through the night.',
    },
    {
      number: '05',
      name: 'Special Occasion Makeup',
      description:
        'For the moments worth remembering — anniversaries, galas, milestones. A look composed around you and the story of the day.',
    },
    {
      number: '06',
      name: 'Photoshoot Makeup',
      description:
        'Editorial-grade artistry built for the lens. Sculpted, balanced and enduring under studio and natural light alike.',
    },
  ],

  // ---------- Service options for the inquiry form dropdown ----------
  serviceOptions: [
    'Bridal Makeup',
    'Engagement Makeup',
    'Reception Makeup',
    'Party Makeup',
    'Special Occasion Makeup',
    'Photoshoot Makeup',
    'Other / Not sure yet',
  ],
}

/**
 * Build a wa.me link from the configured WhatsApp number.
 * Returns null if the number is still the placeholder.
 */
export function buildWhatsAppLink(message) {
  const raw = siteConfig.contact.whatsapp || ''
  if (!raw || raw.startsWith('【')) return null
  const digits = raw.replace(/\D/g, '')
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${text}`
}

/**
 * Returns true if a contact field is still a placeholder.
 * Used by the UI to show subtle "configure me" hints to the owner only
 * (never displayed as broken content to end visitors).
 */
export function isPlaceholder(value) {
  if (!value) return true
  if (typeof value !== 'string') return false
  return value.includes('【')
}
