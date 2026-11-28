import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Workplaces } from '@/components/workplaces'
import { Skills } from '@/components/skills'
import { Experiences } from '@/components/experiences'
import { Achievements } from '@/components/achievements'
import { SiteFooter } from '@/components/site-footer'

function SectionFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-8rem)] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-foreground/15 bg-accent/[0.08] *:flex *:flex-1 *:flex-col *:justify-center md:min-h-[calc(100svh-9rem)]">
      {children}
    </div>
  )
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-col gap-6 px-3 pt-8 pb-6 md:gap-8 md:px-6 md:pt-12 md:pb-8">
        <SectionFrame>
          <Hero />
        </SectionFrame>
        <SectionFrame>
          <Workplaces />
        </SectionFrame>
        <SectionFrame>
          <Skills />
        </SectionFrame>
        <SectionFrame>
          <Experiences />
        </SectionFrame>
        <SectionFrame>
          <Achievements />
        </SectionFrame>
      </main>
      <SiteFooter />
    </>
  )
}
