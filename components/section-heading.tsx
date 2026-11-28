import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: string
  description?: string
  /** Optional content shown on the right instead of (or after) the description, e.g. filters */
  aside?: ReactNode
  id: string
  inverted?: boolean
}

export function SectionHeading({ index, eyebrow, title, description, aside, id, inverted }: SectionHeadingProps) {
  const muted = inverted ? 'text-background/60' : 'text-muted-foreground'

  return (
    <div
      className={cn(
        'flex flex-col gap-4 border-t pt-5 short:pt-4 md:flex-row md:items-end md:justify-between',
        inverted ? 'border-background/20' : 'border-foreground/15',
      )}
    >
      <div className="flex flex-col gap-2">
        <p className={cn('font-mono text-xs uppercase tracking-[0.2em]', muted)}>
          <span className="text-accent">{index}</span> / {eyebrow}
        </p>
        <h2 id={id} className="font-serif text-4xl leading-none tracking-tight text-balance md:text-5xl short:text-4xl">
          {title}
        </h2>
      </div>
      {description ? <p className={cn('max-w-md text-sm text-pretty leading-relaxed md:text-base short:text-sm', muted)}>{description}</p> : null}
      {aside}
    </div>
  )
}
