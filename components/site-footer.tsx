import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-foreground/10 bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-accent">05</span> / Contact
          </p>
          <h2 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
            {"Let's build something "}
            <em className="text-accent">thoughtful</em> together.
          </h2>
          <a
            href={`mailto:${profile.email}`}
            data-track="click_email"
            data-track-label="Contact section"
            className="inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-xl transition-colors hover:border-accent hover:text-accent md:text-2xl"
          >
            {profile.email}
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-6 border-t border-foreground/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  data-track={s.label === 'Email' ? 'click_email' : 'click_linkedin'}
                  data-track-label="Footer"
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-sm transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
