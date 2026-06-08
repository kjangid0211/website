"use client"

import { useEffect, useRef, useState } from "react"
import { stats } from "@/lib/content"

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, inView }
}

function Counter({ value, active }: { value: string; active: boolean }) {
  const target = Number.parseInt(value.replace(/\D/g, ""), 10) || 0
  const suffix = value.replace(/[0-9]/g, "")
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let frame: number
    const duration = 1400
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function StatsCounter() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section className="bg-primary text-primary-foreground">
      <div ref={ref} className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">
                <Counter value={stat.value} active={inView} />
              </p>
              <p className="mt-2 text-sm leading-snug text-primary-foreground/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
