'use client'

import { useState } from 'react'
import { BadgeCheck, GraduationCap } from 'lucide-react'
import { achievements, type Achievement } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const categoryIcons: Record<Achievement['category'], typeof BadgeCheck> = {
  Education: GraduationCap,
  Certification: BadgeCheck,
}

const filters = ['All', 'Education', 'Certification'] as const

export function Achievements() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visible = filter === 'All' ? achievements : achievements.filter((a) => a.category === filter)

  return (
    <section aria-labelledby="achievements-title" id="achievements" className="scroll-mt-26 md:scroll-mt-28 py-12 short:py-8 xshort:py-5">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="achievements-title"
          index="04"
          eyebrow="Achievements"
          title="Achievements I've earned along the way"
          description="Education and certifications I'm proud of."
        />

        <div className="mt-8 flex flex-wrap gap-2 short:mt-5 xshort:mt-3" role="group" aria-label="Filter achievements">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors short:py-1.5',
                filter === f
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-foreground/15 hover:border-foreground',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <ul
          className={cn('mt-6 grid gap-4 short:mt-4 xshort:gap-3 sm:grid-cols-2', achievements.length > 2 && 'lg:grid-cols-3')}
          aria-live="polite"
        >
          {visible.map((item) => {
            const Icon = categoryIcons[item.category]
            return (
              <li
                key={item.title}
                className="group flex flex-col gap-3 rounded-2xl border border-foreground/10 bg-card p-5 short:gap-3 transition-colors hover:border-accent/50"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <p className="flex items-baseline justify-between gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      {item.category}
                      <span className="font-serif text-xl tracking-normal text-muted-foreground normal-case">{item.year}</span>
                    </p>
                    <h3 className="text-lg font-medium leading-snug tracking-tight">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.issuer}</p>
                  </div>
                </div>
                {item.description ? (
                  <p className="mt-auto text-sm leading-relaxed text-pretty">{item.description}</p>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
