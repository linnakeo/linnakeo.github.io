'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { ThemeToggle } from '@/components/theme-toggle'

const navItems = [
  { href: '#top', label: 'About Me' },
  { href: '#workplaces', label: 'Work places' },
  { href: '#skills', label: 'Skills' },
  { href: '#experiences', label: 'Experiences' },
  { href: '#achievements', label: 'Achievements' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/85 px-3 backdrop-blur-md md:px-6">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="relative flex size-11 items-center justify-center rounded-full bg-foreground text-sm font-bold tracking-wide text-background ring-2 ring-accent/30 ring-offset-2 ring-offset-background transition-all group-hover:bg-accent group-hover:ring-accent/60">
            {profile.initials}
            <span
              className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-emerald-500"
              aria-hidden="true"
            />
          </span>
          <span className="hidden font-serif text-[30px] leading-none font-semibold text-accent italic sm:inline">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-foreground/10 bg-card/60 p-1.5">
            {navItems.map((item) => {
              const isActive = active === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group/nav relative isolate flex items-baseline overflow-hidden rounded-full px-4 py-1.5 font-serif text-[22px] italic transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'text-accent-foreground'
                        : 'text-accent [&:hover]:text-accent-foreground focus-visible:text-accent-foreground'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 -z-10 origin-left rounded-full bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        isActive ? 'scale-x-100' : 'scale-x-0 [a:hover>&]:scale-x-100 [a:focus-visible>&]:scale-x-100'
                      }`}
                    />
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-track="click_get_in_touch"
            data-track-label="Header (desktop)"
            className="hidden items-center gap-1.5 rounded-full bg-accent px-5 py-2 font-serif text-[22px] italic text-accent-foreground transition-opacity hover:opacity-90 lg:inline-flex"
          >
            Get in touch
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-foreground/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-foreground/10 lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col py-4">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-foreground/10 last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 py-4 font-serif text-3xl text-accent italic"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-track="click_get_in_touch"
                data-track-label="Header (mobile menu)"
                className="mt-4 mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-3 text-base font-medium text-accent-foreground"
              >
                Get in touch
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
