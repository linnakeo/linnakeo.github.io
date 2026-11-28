import { skillGroups, tools } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Skills() {
  return (
    <section aria-labelledby="skills-title" id="skills" className="scroll-mt-26 md:scroll-mt-28 py-12 short:py-8 xshort:py-5 text-foreground">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Skills"
          title="What I bring to a team"
          description="Core strengths across data analysis, data science, and teamwork — built through real projects in telecom, microfinance, and research."
        />

        <div className="mt-8 grid gap-5 short:mt-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="flex flex-col gap-5 rounded-2xl border border-accent/20 bg-card p-6 shadow-sm shadow-accent/5 short:gap-4 short:p-5"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-3xl leading-tight short:text-2xl">{group.title}</h3>
                <p className="text-sm text-muted-foreground">{group.description}</p>
              </div>
              <ul className="flex flex-col gap-4 short:gap-3">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{skill.name}</span>
                      <span className="font-mono text-xs text-accent">{skill.level}%</span>
                    </div>
                    <div
                      className="h-1 overflow-hidden rounded-full bg-accent/15"
                      role="meter"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="h-full rounded-full bg-accent" style={{ width: `${skill.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 short:mt-5 md:flex-row md:items-center md:gap-8">
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Programming Languages &amp; Tools
          </p>
          <ul className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <li key={tool} className="rounded-full border border-accent/25 bg-card px-3 py-1 text-sm short:px-2.5 short:text-xs">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
