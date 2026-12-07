import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, MessageCircle, MapPin, Mail, Phone, Check } from 'lucide-react'
import { siteConfig, buildWhatsAppLink, isPlaceholder } from '../data/siteConfig'
import Reveal from './Reveal'

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState(null)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const buildMessage = () => {
    const lines = [
      'Hello! I would like to book an appointment.',
      '',
      `Name: ${form.name || '—'}`,
      `Phone: ${form.phone || '—'}`,
      `Service: ${form.service || '—'}`,
      `Event date: ${form.date || '—'}`,
      '',
      'Message:',
      form.message || '—',
      '',
      `— sent from ${siteConfig.brand.name} website`,
    ]
    return lines.join('\n')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const url = buildWhatsAppLink(buildMessage())
    setWhatsappUrl(url)
    setSubmitted(true)
  }

  const resetForm = () => {
    setSubmitted(false)
    setWhatsappUrl(null)
    setForm({ name: '', phone: '', service: '', date: '', message: '' })
  }

  const waLink = buildWhatsAppLink('Hello! I would like to enquire about your makeup services.')

  return (
    <section
      id="contact"
      className="relative bg-ivory pt-8 sm:pt-10 lg:pt-12 pb-20 sm:pb-28 lg:pb-32 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <Reveal delay={0.1} className="flex items-center gap-4 mb-12 sm:mb-16">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-champagne">
            05 — Booking & Contact
          </span>
          <span className="flex-1 h-px bg-champagne/20" />
        </Reveal>

        <div className="grid grid-cols-12 gap-6 sm:gap-10 mb-16 sm:mb-20 items-end">
          <div className="col-span-12 lg:col-span-8">
            <Reveal
              as="h2"
              delay={0.15}
              className="font-editorial text-ink leading-[1.02] tracking-[-0.005em] text-[clamp(2rem,5.5vw,4.5rem)]"
            >
              Your beauty moment
              <br />
              <span className="italic text-champagne-dark">starts here.</span>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <Reveal
              as="p"
              delay={0.2}
              className="font-body text-sm sm:text-base text-muted leading-relaxed font-light max-w-sm lg:ml-auto"
            >
              Whether it’s your wedding day, a special celebration or a moment
              worth remembering, let’s create something beautiful together.
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* Left — contact channels */}
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            <Reveal delay={0.1} className="mb-8">
              <span className="eyebrow mb-4 block">Primary Booking</span>
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 group"
                >
                  <span className="w-12 h-12 border border-champagne/40 rounded-full flex items-center justify-center text-champagne-dark group-hover:bg-champagne group-hover:text-ivory transition-all duration-500">
                    <MessageCircle size={18} strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block font-editorial text-2xl text-ink group-hover:text-champagne-dark transition-colors">
                      WhatsApp
                    </span>
                    <span className="block font-body text-xs text-muted mt-1">
                      {siteConfig.contact.whatsappDisplay}
                    </span>
                  </span>
                </a>
              ) : (
                <div className="flex items-start gap-4 p-5 border border-champagne/20 bg-sand/40">
                  <MessageCircle size={18} strokeWidth={1.5} className="text-champagne-dark mt-1" />
                  <div>
                    <span className="block font-editorial text-xl text-ink">WhatsApp</span>
                    <span className="block font-body text-xs text-muted mt-1">
                      {siteConfig.contact.whatsappDisplay}
                    </span>
                    <span className="block font-body text-[10px] uppercase tracking-[0.28em] text-champagne mt-2">
                      Configure in src/data/siteConfig.js
                    </span>
                  </div>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.15} className="hairline mb-8" />

            <Reveal delay={0.2} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Instagram */}
              <a
                href={isPlaceholder(siteConfig.contact.instagram.url) ? undefined : siteConfig.contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block ${isPlaceholder(siteConfig.contact.instagram.url) ? 'pointer-events-none opacity-70' : 'group'}`}
              >
                <span className="eyebrow mb-3 block">Instagram</span>
                <span className="flex items-center gap-3">
                  <Instagram size={16} strokeWidth={1.4} className="text-champagne-dark" />
                  <span className="font-editorial text-lg text-ink group-hover:text-champagne-dark transition-colors">
                    {siteConfig.contact.instagram.handle}
                  </span>
                </span>
              </a>

              {/* Email */}
              <div>
                <span className="eyebrow mb-3 block">Email</span>
                <span className="flex items-center gap-3">
                  <Mail size={16} strokeWidth={1.4} className="text-champagne-dark" />
                  <span className="font-editorial text-lg text-ink">
                    {siteConfig.contact.email}
                  </span>
                </span>
              </div>

              {/* Phone */}
              <div>
                <span className="eyebrow mb-3 block">Phone</span>
                <span className="flex items-center gap-3">
                  <Phone size={16} strokeWidth={1.4} className="text-champagne-dark" />
                  <span className="font-editorial text-lg text-ink">
                    {siteConfig.contact.phone}
                  </span>
                </span>
              </div>

              {/* Location */}
              <div>
                <span className="eyebrow mb-3 block">Location</span>
                <span className="flex items-center gap-3">
                  <MapPin size={16} strokeWidth={1.4} className="text-champagne-dark" />
                  <span className="font-editorial text-lg text-ink">
                    {siteConfig.contact.location}
                  </span>
                </span>
                <span className="block font-body text-xs text-muted mt-2 ml-7">
                  {siteConfig.contact.serviceArea}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-auto pt-8 border-t border-champagne/15">
              <p className="font-editorial italic text-xl text-ink/80 leading-snug">
                Private appointments, by reservation.
                <br />
                <span className="text-champagne-dark">Let’s begin a conversation.</span>
              </p>
            </Reveal>
          </div>

          {/* Right — inquiry form */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal className="relative bg-sand/50 border border-champagne/20 p-6 sm:p-10 lg:p-12">
              {/* Decorative corner ticks */}
              <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-champagne/40" />
              <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-champagne/40" />
              <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-champagne/40" />
              <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-champagne/40" />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 mx-auto mb-6 border border-champagne rounded-full flex items-center justify-center text-champagne-dark">
                    <Check size={24} strokeWidth={1.4} />
                  </div>
                  <h3 className="font-editorial text-3xl text-ink mb-3">Almost there.</h3>
                  <p className="font-body text-sm text-muted max-w-md mx-auto leading-relaxed">
                    Your inquiry is ready. Click below to send it via WhatsApp
                    and complete your booking request.
                  </p>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxe mt-8"
                    >
                      <span>Send via WhatsApp</span>
                    </a>
                  ) : (
                    <p className="font-body text-xs text-champagne mt-6 max-w-md mx-auto">
                      WhatsApp number not yet configured. Add it in
                      <code className="font-mono text-[10px] mx-1">src/data/siteConfig.js</code>
                      to enable direct booking.
                    </p>
                  )}
                  <button
                    onClick={resetForm}
                    className="link-editorial text-ink/60 hover:text-ink mt-8 mx-auto block"
                  >
                    ← Edit my details
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div>
                    <span className="eyebrow mb-2 block">Appointment Inquiry</span>
                    <p className="font-editorial italic text-2xl text-ink/80">
                      Tell us about your moment.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field
                      label="Full Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                    <Field
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+XX XXX XXX XXXX"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="eyebrow">Service Required</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                        className="bg-transparent border-b border-champagne/40 py-3 font-body text-sm text-ink focus:outline-none focus:border-champagne transition-colors"
                      >
                        <option value="">Select a service…</option>
                        {siteConfig.serviceOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <Field
                      label="Event Date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      placeholder=""
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="eyebrow">Additional Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your event, your vision, anything we should know…"
                      className="bg-transparent border-b border-champagne/40 py-3 font-body text-sm text-ink focus:outline-none focus:border-champagne transition-colors resize-none placeholder:text-muted/60"
                    />
                  </div>

                  <button type="submit" className="btn-luxe mt-4 self-start">
                    <span>Book Your Appointment</span>
                  </button>

                  <p className="font-body text-[10px] uppercase tracking-[0.28em] text-muted/70 mt-2">
                    Submitting opens WhatsApp with your details pre-filled —
                    the primary booking method.
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, required, type = 'text', placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="eyebrow">{label}{required && <span className="text-champagne ml-1">*</span>}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="bg-transparent border-b border-champagne/40 py-3 font-body text-sm text-ink focus:outline-none focus:border-champagne transition-colors placeholder:text-muted/60"
      />
    </div>
  )
}
