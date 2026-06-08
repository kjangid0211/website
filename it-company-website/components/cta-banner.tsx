import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-12 text-primary-foreground sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to build software that moves your business forward?
              </h2>
              <p className="mt-3 leading-relaxed text-primary-foreground/80">
                Let&apos;s talk about your project. Our team is ready to turn your idea into a reliable, scalable
                product.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary" className="shrink-0">
              <Link href="/contact">
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, oklch(0.7 0.13 195 / 0.35), transparent 40%), radial-gradient(circle at 80% 0%, oklch(0.55 0.13 256 / 0.4), transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</span>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/80">{description}</p>
      </div>
    </section>
  )
}
