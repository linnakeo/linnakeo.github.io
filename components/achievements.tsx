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

const filters = ['All', 'Education', 'KNIME', 'Coursera', 'DataCamp'] as const

export function Achievements() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visible =
    filter === 'All'
      ? achievements
      : achievements.filter((a) => (filter === 'Education' ? a.category === 'Education' : a.provider === filter))

  return (
    <section aria-labelledby="achievements-title" id="achievements" className="scroll-mt-26 md:scroll-mt-28 py-12 short:py-8 xshort:py-5">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="achievements-title"
          index="04"
          eyebrow="Achievements"
          title="Achievements I've earned along the way"
          aside={
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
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
          }
        />

        <ul
          className={cn(
            'mt-6 grid gap-3 short:mt-5 sm:grid-cols-2',
            achievements.length > 2 && 'lg:grid-cols-3',
            achievements.length > 6 && 'xl:grid-cols-4',
          )}
          aria-live="polite"
        >
          {visible.map((item) => {
            const Icon = categoryIcons[item.category]
            return (
              <li
                key={item.title}
                className="group flex flex-col gap-3 rounded-2xl border border-foreground/10 bg-card p-4 short:py-3 transition-colors hover:border-accent/50"
              >
                <div className="flex flex-col gap-1">
                  <p className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    <span className="flex items-center gap-2">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      {item.category}
                    </span>
                    <span className="font-serif text-lg tracking-normal text-muted-foreground normal-case">{item.year}</span>
                  </p>
                  <h3 className="mt-1 text-[15px] font-medium leading-snug tracking-tight text-pretty">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.issuer}</p>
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
