import Image from 'next/image'
import { asset } from '@/lib/utils'
import { ArrowDownRight } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-26 md:scroll-mt-28">
      <dl className="grid grid-cols-2 border-b border-foreground/15 md:grid-cols-4">
        {profile.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-1 px-5 py-5 short:py-3 md:px-8 ${i % 2 === 1 ? 'border-l border-foreground/15' : ''} ${
              i > 1 ? 'border-t border-foreground/15 md:border-t-0' : ''
            } ${i > 0 ? 'md:border-l md:border-foreground/15' : ''}`}
          >
            <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-serif text-4xl leading-none">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-10 px-5 pt-10 pb-14 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-12 md:px-8 md:py-10 short:py-6">
        <div className="flex flex-col gap-6 short:gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">About me</p>
              <p className="font-serif text-2xl leading-tight tracking-tight md:text-3xl">
                {profile.name} <span className="text-muted-foreground">—</span>{' '}
                <em className="text-accent">{profile.role}</em>
              </p>
            </div>
            <h1
              id="hero-title"
              className="font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl short:text-5xl short:lg:text-6xl"
            >
              I turn <em className="text-accent">raw data</em> into clear decisions teams can trust.
            </h1>
          </div>

          <p className="max-w-xl text-base leading-relaxed md:text-lg short:text-base text-pretty text-muted-foreground">{profile.summary}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#experiences"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              View my experience
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-[min(30rem,calc(100svh-22rem))] md:min-h-64 rounded-2xl bg-muted">
            <Image
              src={asset('/images/portrait.png')}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-xl bg-foreground px-4 py-3 text-background shadow-lg">
            <p className="font-serif text-3xl leading-none">4+ yrs</p>
            <p className="mt-1 text-xs text-background/70">turning data into insight</p>
          </div>
        </div>
      </div>
    </section>
  )
}
