import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { featuredServices } from '../data/services'
import { SectionHeading } from './ui'

export function Services({ onSelect }: { onSelect: (categoryId: string) => void }) {
  return (
    <section id="services" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Grooming Services"
          description="From haircuts to skincare, we offer a full range of services to keep you looking sharp and feeling great."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {featuredServices.map((service, i) => (
            <motion.button
              key={service.title}
              type="button"
              onClick={() => onSelect(service.categoryId)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="group relative aspect-[16/11] overflow-hidden rounded-lg bg-ink text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold min-[480px]:aspect-[13/9]"
              aria-label={`${service.title} — view prices`}
            >
              <img
                src={service.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <ArrowUpRight size={16} />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-heading text-base font-semibold text-white transition-colors group-hover:text-gold-light">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {service.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
