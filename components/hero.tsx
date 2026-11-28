import Image from 'next/image'
import { asset } from '@/lib/utils'
import { ArrowDownRight } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { Stats } from '@/components/stats'

const rise = 'animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out fill-mode-both motion-reduce:animate-none'
const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-26 md:scroll-mt-28">
      <Stats stats={profile.stats} />

      <div className="grid gap-10 px-5 pt-10 pb-14 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-12 md:px-8 md:py-10 short:py-6">
        <div className="flex flex-col gap-6 short:gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className={`font-mono text-xs uppercase tracking-[0.2em] text-accent ${rise}`} style={delay(100)}>
                About me
              </p>
              <p className={`font-serif text-2xl leading-tight tracking-tight md:text-3xl ${rise}`} style={delay(200)}>
                {profile.name} <span className="text-muted-foreground">—</span>{' '}
                <em className="text-accent">{profile.role}</em>
              </p>
            </div>
            <h1
              id="hero-title"
              className={`font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl short:text-5xl short:lg:text-6xl ${rise}`}
              style={delay(320)}
            >
              I turn{' '}
              <em className="relative inline-block text-accent">
                raw data
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[0.07em] origin-left rounded-full bg-accent/60 animate-underline motion-reduce:animate-none"
                  style={delay(1100)}
                />
              </em>{' '}
              into clear decisions teams can trust.
            </h1>
          </div>

          <p
            className={`max-w-xl text-base leading-relaxed md:text-lg short:text-base text-pretty text-muted-foreground ${rise}`}
            style={delay(460)}
          >
            {profile.summary}
          </p>

          <div className={`flex flex-wrap items-center gap-3 ${rise}`} style={delay(600)}>
            <a
              href="#experiences"
              data-track="click_view_experience"
              className="group/btn inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg hover:shadow-accent/25"
            >
              View my experience
              <ArrowDownRight
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={`mailto:${profile.email}`}
              data-track="click_email"
              data-track-label="About Me button"
              className="inline-flex items-center rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div
          className="group/photo relative isolate mx-auto w-full max-w-sm animate-in fade-in zoom-in-95 duration-1000 ease-out fill-mode-both motion-reduce:animate-none md:max-w-none"
          style={delay(250)}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-2xl border-2 border-accent/40 transition-transform duration-500 ease-out group-hover/photo:translate-x-4 group-hover/photo:translate-y-4 motion-reduce:transition-none"
          />
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-[min(30rem,calc(100svh-22rem))] md:min-h-64 rounded-2xl bg-muted">
            <Image
              src={asset('/images/portrait.webp')}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover/photo:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
          <div
            className="absolute -bottom-5 left-5 animate-in fade-in zoom-in-90 slide-in-from-bottom-2 duration-500 ease-out fill-mode-both motion-reduce:animate-none"
            style={delay(900)}
          >
            <div className="rounded-xl bg-foreground px-4 py-3 text-background shadow-lg animate-float motion-reduce:animate-none">
              <p className="font-serif text-3xl leading-none">4+ yrs</p>
              <p className="mt-1 text-xs text-background/70">turning data into insight</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
