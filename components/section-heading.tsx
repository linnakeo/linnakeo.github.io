import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: string
  description?: string
  id: string
  inverted?: boolean
}

export function SectionHeading({ index, eyebrow, title, description, id, inverted }: SectionHeadingProps) {
  const muted = inverted ? 'text-background/60' : 'text-muted-foreground'

  return (
    <div
      className={cn(
        'flex flex-col gap-6 border-t pt-6 md:flex-row md:items-end md:justify-between',
        inverted ? 'border-background/20' : 'border-foreground/15',
      )}
    >
      <div className="flex flex-col gap-3">
        <p className={cn('font-mono text-xs uppercase tracking-[0.2em]', muted)}>
          <span className="text-accent">{index}</span> / {eyebrow}
        </p>
        <h2 id={id} className="font-serif text-4xl leading-none tracking-tight text-balance md:text-6xl">
          {title}
        </h2>
      </div>
      {description ? <p className={cn('max-w-md text-pretty leading-relaxed', muted)}>{description}</p> : null}
    </div>
  )
}
