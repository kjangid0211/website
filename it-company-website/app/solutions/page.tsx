import type { Metadata } from "next"
import { CheckCircle2 } from "lucide-react"
import { solutions } from "@/lib/content"
import { iconMap } from "@/lib/icon-map"
import { PageHero, CtaBanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: "Solutions | West Elinor Technologies",
  description:
    "Explore West Elinor's software solutions: Learning & Development, web and mobile applications, business technology, and digital marketing.",
}

const benefits = [
  "Latest technology stacks and frameworks",
  "Scalable architecture built for growth",
  "Dedicated teams with deep domain expertise",
  "Transparent, cost-effective delivery",
]

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title="Software solutions for organizations of any size"
        description="We leverage the latest developments in technology to bring your business the software it needs to succeed across every vertical."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => {
              const Icon = iconMap[s.icon]
              return (
                <div
                  key={s.title}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {Icon ? <Icon className="size-6" /> : null}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">The West Elinor Edge</span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Solutions engineered to deliver measurable business value
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Whether you need a learning platform, a web application, a mobile app, or a complete digital growth
              strategy, we bring the technology and the team to make it happen.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm font-medium text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
