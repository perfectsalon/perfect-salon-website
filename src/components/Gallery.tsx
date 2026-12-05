import { useEffect, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { galleryImages, type GalleryImage } from '../data/services'
import { SectionHeading } from './ui'

const half = Math.ceil(galleryImages.length / 2)
const rows = [
  { direction: 'left', duration: '48s', items: galleryImages.slice(0, half) },
  { direction: 'right', duration: '52s', items: galleryImages.slice(half) },
] as const

export function Gallery() {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null)

  return (
    <section id="gallery" className="overflow-hidden bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Space"
          title="Take a Look at Our Salon"
          description="Modern, clean and designed for your comfort."
          light
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="marquee-mask mt-10 space-y-4 sm:mt-12 sm:space-y-5"
      >
        {rows.map((row) => (
          <MarqueeRow
            key={row.direction}
            items={row.items}
            direction={row.direction}
            duration={row.duration}
            onSelect={setActiveImage}
          />
        ))}
      </motion.div>

      <GalleryLightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </section>
  )
}

function MarqueeRow({
  items,
  direction,
  duration,
  onSelect,
}: {
  items: readonly GalleryImage[]
  direction: 'left' | 'right'
  duration: string
  onSelect: (image: GalleryImage) => void
}) {
  return (
    <div className="marquee-row overflow-hidden">
      <div
        className="marquee-track flex w-max"
        data-direction={direction}
        style={{ '--marquee-duration': duration } as CSSProperties}
      >
        {[0, 1].map((copy) =>
          items.map((img) => (
            <GalleryCard
              key={`${copy}-${img.src}`}
              image={img}
              hidden={copy === 1}
              onSelect={onSelect}
            />
          )),
        )}
      </div>
    </div>
  )
}

function GalleryCard({
  image,
  hidden,
  onSelect,
}: {
  image: GalleryImage
  hidden: boolean
  onSelect: (image: GalleryImage) => void
}) {
  return (
    <div className="shrink-0 pr-4 sm:pr-5" aria-hidden={hidden || undefined}>
      <button
        type="button"
        onClick={() => onSelect(image)}
        tabIndex={hidden ? -1 : 0}
        aria-label={hidden ? undefined : `View ${image.alt}`}
        className="group w-[230px] cursor-pointer overflow-hidden rounded-xl border border-white/10 text-left transition-colors duration-300 hover:border-gold/50 focus-visible:border-gold focus-visible:outline-none sm:w-[280px]"
      >
        <img
          src={image.src}
          alt={hidden ? '' : image.alt}
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>
    </div>
  )
}

function GalleryLightbox({
  image,
  onClose,
}: {
  image: GalleryImage | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!image) return
    document.body.classList.add('modal-open')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <X size={22} />
          </button>

          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            role="dialog"
            aria-modal="true"
            aria-label={image.alt}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] max-w-full rounded-lg object-contain shadow-2xl sm:max-w-5xl"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
