import { solutions } from "@/lib/content"
import { iconMap } from "@/lib/icon-map"
import { SectionHeading } from "@/components/section-heading"

export function SolutionsGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="Our Solutions"
          title="Software solutions built around your business"
          description="West Elinor Technologies leverages the latest developments in technology to deliver the software your business needs to succeed."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => {
            const Icon = iconMap[s.icon]
            return (
              <div
                key={s.title}
                className="group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {Icon ? <Icon className="size-6" /> : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
