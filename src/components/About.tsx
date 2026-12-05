import { motion } from 'framer-motion'
import { Armchair, BadgeCheck, ShoppingBag } from 'lucide-react'

const points = [
  { icon: BadgeCheck, title: 'Expert Team', text: 'Trained & skilled' },
  { icon: ShoppingBag, title: 'Premium Products', text: 'Stylist recommended' },
  { icon: Armchair, title: 'Comfortable Space', text: 'Relax & unwind' },
]

export function About() {
  return (
    <section id="about" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-lg"
        >
          <img
            src="/images/about-interior.webp"
            alt="Inside Perfect Salon"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover lg:aspect-[2/1]"
          />
          <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">
            About Perfect Salon
          </p>
          <h2 className="mt-2 font-heading text-[1.75rem] font-bold leading-tight text-white sm:text-3xl md:text-[2.1rem]">
            More Than Just a Haircut
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[0.95rem]">
            Perfect Salon is a men&apos;s grooming destination, designed for
            those who value style, quality and self-care. Our experienced team
            is dedicated to giving you a personalized experience with the
            highest standards of hygiene and service.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-5">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 text-gold">
                  <Icon size={16} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block text-[0.78rem] font-semibold text-white">
                    {title}
                  </span>
                  <span className="block text-[0.7rem] text-white/55">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
