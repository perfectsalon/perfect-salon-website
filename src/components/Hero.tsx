import { motion } from 'framer-motion'
import { ArrowRight, Clock, Phone, ShieldCheck, Smile, Star } from 'lucide-react'
import { contactInfo } from '../data/services'

const ease = [0.22, 1, 0.36, 1] as const

const features = [
  { icon: ShieldCheck, title: 'Professional Stylists', text: 'Skilled & experienced team' },
  { icon: Clock, title: 'Clean & Hygienic', text: 'Safe and comfortable space' },
  { icon: Star, title: 'Premium Products', text: 'Top quality, trusted brands' },
  { icon: Smile, title: 'Relaxing Experience', text: 'Your comfort is our priority' },
]

const appointmentHref = `tel:${contactInfo.appointmentPhone.replace(/[\s-]/g, '')}`

export function Hero() {
  return (
    <>
      <section id="top" className="relative overflow-hidden bg-ink">
        <motion.div
          className="absolute inset-0 md:left-[36%]"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease }}
        >
          <img
            src="/images/hero.webp"
            alt="Barber styling a client's hair at Perfect Salon"
            className="h-full w-full object-cover object-[22%_center] md:object-[18%_center]"
            fetchPriority="high"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30 md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink from-[36%] via-ink/50 via-[52%] to-ink/5 md:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-ink/70 to-transparent md:block" />

        <div className="relative mx-auto flex min-h-[88svh] max-w-6xl items-end px-4 pb-14 pt-28 sm:px-6 md:min-h-[500px] md:items-center md:pb-14 md:pt-28 lg:min-h-[680px] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            className="max-w-md lg:max-w-lg"
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold sm:text-xs">
              Look Good <span className="mx-1.5">•</span> Feel Confident
            </p>
            <h1 className="mt-3 font-heading text-[length:clamp(1.5rem,9.6vw_-_0.2rem,2.35rem)] font-bold leading-[1.15] text-white sm:text-[2.6rem] lg:text-[2.85rem]">
              <span className="whitespace-nowrap">Premium Grooming</span>
              <br />
              <span className="whitespace-nowrap">for Modern Men</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">
              At Perfect Salon, we bring out the best in you with professional
              grooming, expert stylists and a relaxing experience. Because you
              deserve to look your best, every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={appointmentHref}
                className="inline-flex items-center gap-2 rounded-md bg-gold-light px-6 py-3 text-sm font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(216,188,144,0.7)] transition-colors hover:bg-gold"
              >
                <Phone size={16} strokeWidth={2} />
                Book an Appointment
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold-light"
              >
                Explore Our Services
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="border-y border-white/5 bg-ink-2">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`flex items-center gap-3 py-5 sm:gap-4 sm:py-7 lg:justify-center ${
                i % 2 === 1 ? 'pl-3 sm:pl-6 lg:pl-0' : 'pr-3 sm:pr-6 lg:pr-0'
              } ${i < 2 ? 'border-b border-white/10 lg:border-b-0' : ''} ${
                i % 2 === 0 ? 'border-r border-white/10' : ''
              } ${i === 1 ? 'lg:border-r' : ''} ${i === 3 ? 'lg:border-r-0' : ''}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold sm:h-11 sm:w-11">
                <Icon size={18} strokeWidth={1.6} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.8rem] font-semibold text-white sm:text-sm">
                  {title}
                </span>
                <span className="mt-0.5 block text-[0.7rem] leading-snug text-white/55 sm:text-xs">
                  {text}
                </span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </>
  )
}
