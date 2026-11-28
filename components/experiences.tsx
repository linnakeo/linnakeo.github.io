import { experiences } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Experiences() {
  return (
    <section aria-labelledby="experiences-title" id="experiences" className="scroll-mt-26 md:scroll-mt-28 py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="experiences-title"
          index="03"
          eyebrow="Experiences"
          title="Selected work & impact"
          description="A closer look at projects I led — the problem, how I approached it, and what changed as a result."
        />

        <ol className="mt-12 flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <li key={exp.title}>
              <article className="grid gap-8 rounded-2xl border border-foreground/10 bg-card p-6 md:grid-cols-[1fr_1.6fr] md:p-10">
                <div className="flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <p className="font-mono text-xs text-muted-foreground">
                      <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> · {exp.context} ·{' '}
                      {exp.year}
                    </p>
                    <h3 className="font-serif text-3xl leading-tight text-balance md:text-4xl">{exp.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-6">
                  <dl className="grid gap-6 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        The challenge
                      </dt>
                      <dd className="leading-relaxed text-pretty">{exp.problem}</dd>
                    </div>
                    <div className="flex flex-col gap-2">
                      <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        My approach
                      </dt>
                      <dd className="leading-relaxed text-pretty">{exp.approach}</dd>
                    </div>
                  </dl>
                  <dl className="grid grid-cols-2 gap-4 border-t border-foreground/10 pt-6">
                    {exp.impact.map((m) => (
                      <div key={m.label} className="flex flex-col gap-1">
                        <dt className="order-2 text-sm text-muted-foreground">{m.label}</dt>
                        <dd className="order-1 font-serif text-5xl leading-none text-accent">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
