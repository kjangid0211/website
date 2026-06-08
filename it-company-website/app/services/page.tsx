import type { Metadata } from "next"
import { Check } from "lucide-react"
import { services } from "@/lib/content"
import { iconMap } from "@/lib/icon-map"
import { PageHero, CtaBanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: "Services | West Elinor Technologies",
  description:
    "A wide range of software development and value-added services: eLearning, web applications, mobile apps, SEO, and digital marketing.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="A full range of software development services"
        description="We maintain the quality, efficiency, and sensitivity that define our service standards — delivered in the most cost-effective way."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((group) => {
              const Icon = iconMap[group.icon]
              return (
                <div key={group.group} className="rounded-2xl border border-border bg-card p-8">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      {Icon ? <Icon className="size-6" /> : null}
                    </div>
                    <h2 className="text-xl font-semibold text-foreground">{group.group}</h2>
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Quality and affordable services, delivered with care
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            West Elinor Technologies is an IT solution provider offering software development and value-added services
            by maintaining quality, efficiency, and sensitivity throughout every engagement.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
