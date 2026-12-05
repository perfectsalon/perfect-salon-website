import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { testimonials } from '../data/services'
import { SectionHeading } from './ui'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? 'fill-gold text-gold' : 'text-ink/20'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const cardPositions = () => {
    const cards = Array.from(trackRef.current?.children ?? []) as HTMLElement[]
    return cards.map((card) => card.offsetLeft - cards[0].offsetLeft)
  }

  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      setActive(testimonials.length - 1)
      return
    }
    const distances = cardPositions().map((pos) => Math.abs(pos - track.scrollLeft))
    setActive(distances.indexOf(Math.min(...distances)))
  }

  const goTo = (index: number) => {
    const track = trackRef.current
    const pos = cardPositions()[index]
    if (!track || pos === undefined) return
    track.scrollTo({ left: Math.min(pos, track.scrollWidth - track.clientWidth), behavior: 'smooth' })
  }

  return (
    <section id="testimonials" className="overflow-hidden bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Clients Say"
          description="Real words from the gentlemen who trust us with their look."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-8 sm:mt-10"
        >
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
          >
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="relative flex w-[86%] shrink-0 snap-start flex-col rounded-lg border border-ink/10 bg-paper p-5 transition-all duration-300 min-[480px]:w-[70%] sm:w-[60%] sm:p-6 lg:w-auto lg:p-7 lg:hover:-translate-y-1 lg:hover:border-gold/60 lg:hover:shadow-[0_20px_40px_-28px_rgba(0,0,0,0.45)]"
              >
                <Quote
                  className="absolute right-4 top-4 h-7 w-7 text-gold/25 sm:right-5 sm:top-5 sm:h-8 sm:w-8"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <Stars count={t.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4 sm:mt-6 sm:pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-heading text-sm font-semibold text-gold-light">
                    {t.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block truncate text-xs text-ink/55">{t.service}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-5 flex justify-center gap-2 lg:hidden">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show review ${i + 1}`}
                aria-current={active === i || undefined}
                className="flex h-6 items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active === i ? 'w-6 bg-gold' : 'w-1.5 bg-ink/20'
                  }`}
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
