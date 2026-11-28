'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type Stat = { value: string; label: string }

function parse(value: string) {
  const match = value.match(/^(\d+)(.*)$/)
  return match ? { target: Number(match[1]), suffix: match[2] } : { target: null, suffix: value }
}

function CountUp({ value, start }: { value: string; start: boolean }) {
  const { target, suffix } = parse(value)
  const [n, setN] = useState(target ?? 0)

  useEffect(() => {
    if (target === null || !start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target)
      return
    }
    const duration = 1200
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setN(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start])

  return (
    <>
      <span className="tabular-nums">{target === null ? '' : n}</span>
      {suffix ? <span className="ml-0.5 align-super text-[0.55em] text-accent italic">{suffix}</span> : null}
    </>
  )
}

export function Stats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDListElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <dl ref={ref} className="grid grid-cols-2 border-b border-foreground/15 md:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            'group relative isolate flex flex-col gap-2 overflow-hidden px-5 py-5 short:py-3 md:px-8',
            i % 2 === 1 && 'border-l border-foreground/15',
            i > 1 && 'border-t border-foreground/15 md:border-t-0',
            i > 0 && 'md:border-l md:border-foreground/15',
          )}
        >
          {/* hover wash + accent underline */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent/[0.06] transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
          />

          <dt className="order-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-accent">{String(i + 1).padStart(2, '0')}</span>
            <span aria-hidden="true" className="h-px w-4 bg-foreground/25 transition-all duration-500 group-hover:w-8 group-hover:bg-accent" />
            {stat.label}
          </dt>
          <dd className="order-1 font-serif text-5xl leading-none tracking-tight transition-transform duration-500 ease-out group-hover:-translate-y-0.5 short:text-4xl md:text-6xl short:md:text-5xl">
            <span className="sr-only">{stat.value}</span>
            <span aria-hidden="true">
              <CountUp value={stat.value} start={visible} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
