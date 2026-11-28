'use client'

import { useState } from 'react'
import { Award, BadgeCheck, Code2, Mic } from 'lucide-react'
import { achievements, type Achievement } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const categoryIcons: Record<Achievement['category'], typeof Award> = {
  Award,
  Certification: BadgeCheck,
  Speaking: Mic,
  'Open Source': Code2,
}

const filters = ['All', 'Award', 'Certification', 'Speaking', 'Open Source'] as const

export function Achievements() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visible = filter === 'All' ? achievements : achievements.filter((a) => a.category === filter)

  return (
    <section aria-labelledby="achievements-title" id="achievements" className="scroll-mt-26 md:scroll-mt-28 py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="achievements-title"
          index="04"
          eyebrow="Achievements"
          title="Recognition along the way"
          description="Awards, certifications, talks, and open source work I'm proud of."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                filter === f
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-foreground/15 hover:border-foreground',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((item) => {
            const Icon = categoryIcons[item.category]
            return (
              <li
                key={item.title}
                className="group flex flex-col gap-6 rounded-2xl border border-foreground/10 bg-card p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-3xl text-muted-foreground">{item.year}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{item.category}</p>
                  <h3 className="text-xl font-medium leading-snug tracking-tight">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.issuer}</p>
                </div>
                <p className="mt-auto text-sm leading-relaxed text-pretty">{item.description}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
