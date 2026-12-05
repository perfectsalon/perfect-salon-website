import { ArrowUp, ArrowUpRight, Clock, Facebook, Instagram, MapPin, Phone, Youtube } from 'lucide-react'
import type { ReactNode } from 'react'
import { contactInfo, navLinks } from '../data/services'
import { Logo } from './ui'

const socials = [
  { icon: Facebook, label: 'Facebook', href: contactInfo.socials.facebook },
  { icon: Instagram, label: 'Instagram', href: contactInfo.socials.instagram },
  { icon: Youtube, label: 'YouTube', href: contactInfo.socials.youtube },
]

const phoneHref = `tel:${contactInfo.phone.replace(/\s/g, '')}`
const mapsHref = contactInfo.mapsUrl

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-linear-to-b from-[#1c1610] via-[#14100c] to-[#0c0a08] pb-[env(safe-area-inset-bottom)] text-white"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-176 max-w-full -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-end md:justify-between sm:py-14">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold">
              Visit Perfect Salon
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Look Sharp.{' '}
              <span className="bg-linear-to-r from-gold-light to-gold bg-clip-text text-transparent">
                Feel Confident.
              </span>
            </h2>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block max-w-md text-sm leading-relaxed text-white/55 transition-colors hover:text-gold-light"
            >
              {contactInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
            >
              <MapPin size={16} /> Get Directions
            </a>
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold-light"
            >
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              A premium grooming space for modern men — expert stylists, quality products and a
              relaxing vibe.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/3 text-white/75 transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Quick Links">
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Get in Touch">
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.75} />
                <a href={mapsHref} target="_blank" rel="noreferrer" className="text-white/60 hover:text-gold-light">
                  {contactInfo.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.75} />
                <a href={phoneHref} className="text-white/60 hover:text-gold-light">
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </FooterColumn>

          <FooterColumn title="Opening Hours" className="col-span-2 lg:col-span-1">
            <div className="max-w-xs rounded-xl border border-gold/20 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Clock size={16} className="text-gold" strokeWidth={1.75} />
                {contactInfo.days}
              </div>
              <p className="mt-1.5 text-sm text-white/60">{contactInfo.hours}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-2.5 py-1 text-[0.7rem] font-medium text-gold-light">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Open every day
              </p>
            </div>
          </FooterColumn>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none relative select-none whitespace-nowrap text-center font-heading text-[13vw] font-extrabold leading-[0.8] tracking-tight text-white/10 xl:text-[9.5rem]"
      >
        PERFECT SALON
      </p>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-[0.75rem] text-white/45">
            © {new Date().getFullYear()} Perfect Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-[0.75rem] text-white/45">
              Developed by{' '}
              <a
                href="https://nadirhossain.com/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-white/70 transition-colors hover:text-gold-light"
              >
                Nadir Hossain
              </a>
            </p>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  className = '',
  children,
}: {
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-gold">
        {title}
      </h3>
      {children}
    </div>
  )
}
