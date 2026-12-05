import { Scissors } from 'lucide-react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`group flex items-center gap-2.5 ${className}`}>
      <div className="border-2 border-gold rounded-full p-1">
      <Scissors
        className="h-7 w-7 -rotate-90 text-gold transition-transform duration-500 group-hover:rotate-0"
        strokeWidth={1.75}
      />
      </div>
      <span className="leading-none">
        <span className="block font-heading text-lg font-semibold tracking-tight text-white sm:text-xl">
          Perfect Salon
        </span>
        <span className="mt-1 block text-[0.55rem] font-medium uppercase tracking-[0.32em] text-white/75">
          Men&apos;s Grooming
        </span>
      </span>
    </a>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = 'center',
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
  align?: 'center' | 'left'
}) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-xl text-center' : 'max-w-xl'}>
      <p
        className={`text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${
          light ? 'text-gold' : 'text-ink/70'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-heading text-[1.75rem] font-bold leading-tight sm:text-3xl md:text-[2.1rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-sm leading-relaxed ${
            centered ? 'mx-auto max-w-md' : ''
          } ${light ? 'text-white/70' : 'text-ink/65'}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
