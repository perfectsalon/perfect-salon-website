import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppOrderUrl, products } from '../data/products'
import { contactInfo } from '../data/services'
import { SectionHeading } from './ui'

export function Products() {
  return (
    <section id="shop" className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop"
          title="Salon Products for Home"
          description="Take home the same grooming essentials our stylists use — order via WhatsApp and pick up at the salon."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:gap-5 lg:grid-cols-4">
          {products.map((product, i) => {
            const orderHref = buildWhatsAppOrderUrl(contactInfo.whatsapp, product)
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-ink/10"
              >
                <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.size}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">
                  <p className="truncate text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink/45 sm:text-[0.65rem] sm:tracking-[0.18em]">
                    {product.category} · {product.size}
                  </p>
                  <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] font-heading text-[0.9rem] font-semibold leading-snug text-ink sm:mt-1.5 sm:min-h-0 sm:text-base">
                    {product.name}
                  </h3>

                  <div className="mt-auto flex flex-col gap-2.5 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                    <p className="text-sm font-semibold text-ink sm:shrink-0">{product.price}</p>
                    <a
                      href={orderHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2 text-[0.7rem] font-semibold text-white transition-colors hover:bg-gold hover:text-ink sm:min-h-0 sm:w-auto sm:px-3.5"
                    >
                      <MessageCircle size={14} strokeWidth={2} className="shrink-0" />
                      Order
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
