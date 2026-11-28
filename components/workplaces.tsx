'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { workplaces } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export function Workplaces() {
  const [active, setActive] = useState(0)
  const current = workplaces[active]

  return (
    <section aria-labelledby="workplaces-title" className="scroll-mt-26 md:scroll-mt-28 py-12 short:py-8 xshort:py-5" id="workplaces">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="workplaces-title"
          index="01"
          eyebrow="Work places"
          title="My career journey"
          description="From developer to researcher, data analyst, and data scientist — select a company to see each role in detail."
        />

        <div className="mt-8 grid gap-6 short:mt-5 md:grid-cols-[minmax(0,300px)_1fr]">
          <div role="tablist" aria-label="Companies" aria-orientation="vertical" className="flex flex-col">
            {workplaces.map((place, i) => {
              const selected = i === active
              return (
                <button
                  key={place.company}
                  type="button"
                  role="tab"
                  id={`workplace-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="workplace-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                      e.preventDefault()
                      const next =
                        (i + (e.key === 'ArrowDown' ? 1 : -1) + workplaces.length) % workplaces.length
                      setActive(next)
                      document.getElementById(`workplace-tab-${next}`)?.focus()
                    }
                  }}
                  className={cn(
                    'group relative isolate flex items-center justify-between gap-4 overflow-hidden border-b border-foreground/10 py-4 pr-4 pl-5 short:py-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    selected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-0 -z-10 origin-left bg-accent/10 transition-transform duration-500 ease-out motion-reduce:transition-none',
                      selected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-0 left-0 h-full w-[3px] origin-top bg-accent transition-transform duration-500 ease-out motion-reduce:transition-none',
                      selected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100',
                    )}
                  />
                  <span
                    className={cn(
                      'flex flex-col gap-1 transition-transform duration-300 ease-out motion-reduce:transition-none',
                      selected ? 'translate-x-2' : 'group-hover:translate-x-2',
                    )}
                  >
                    <span
                      className={cn(
                        'font-serif text-2xl leading-tight transition-colors short:text-xl duration-300',
                        selected ? 'text-accent italic' : 'group-hover:text-accent',
                      )}
                    >
                      {place.company}
                    </span>
                    <span className="font-mono text-xs">{place.period}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-2.5 shrink-0 rounded-full transition-all duration-300',
                      selected
                        ? 'scale-125 bg-accent ring-4 ring-accent/20'
                        : 'bg-foreground/15 group-hover:scale-125 group-hover:bg-accent/60',
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div
            id="workplace-panel"
            role="tabpanel"
            aria-labelledby={`workplace-tab-${active}`}
            className="rounded-2xl border border-foreground/10 bg-card p-6 md:p-8 short:p-6"
          >
            <div
              key={current.company}
              className="flex animate-in flex-col gap-5 short:gap-4 fade-in slide-in-from-right-6 duration-500 ease-out motion-reduce:animate-none"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-medium tracking-tight md:text-3xl short:text-2xl">{current.role}</h3>
                  <p className="text-muted-foreground">
                    <span className="text-accent">@ {current.company}</span> · {current.location}
                  </p>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs">{current.type}</span>
              </div>

              <p className="max-w-2xl leading-relaxed text-pretty md:text-lg short:text-base">{current.description}</p>

              <ul
                className={cn(
                  'grid gap-2',
                  current.highlights.length > 3 && 'text-sm leading-snug lg:grid-cols-2 lg:gap-x-6 lg:gap-y-3',
                )}
              >
                {current.highlights.map((h, i) => (
                  <li
                    key={h}
                    style={{ animationDelay: `${150 + i * 100}ms` }}
                    className="flex animate-in gap-3 fill-mode-both fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 border-t border-foreground/10 pt-5 short:pt-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Stack</p>
                <ul className="flex flex-wrap gap-2">
                  {current.stack.map((s, i) => (
                    <li
                      key={s}
                      style={{ animationDelay: `${400 + i * 60}ms` }}
                      className="animate-in rounded-full border border-foreground/15 px-3 py-1 text-sm short:px-2.5 short:text-xs transition-colors fill-mode-both zoom-in-90 fade-in duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground motion-reduce:animate-none"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
